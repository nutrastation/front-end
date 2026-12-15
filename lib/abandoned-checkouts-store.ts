import { createAdminClient } from './supabase/admin';
import {
  ORDERS_REALTIME_CHANNEL,
  ABANDONED_REALTIME_EVENT,
} from './realtime-constants';
import {
  AbandonedCheckoutItem,
  AbandonedCheckoutStatus,
  StoredAbandonedCheckout,
  normalizePhoneForWhatsApp,
} from './abandoned-checkout';

export interface UpsertAbandonedCheckoutInput {
  checkoutSessionId: string;
  phone: string;
  name?: string;
  email?: string;
  address?: string;
  city?: string;
  items: AbandonedCheckoutItem[];
  productAmount: number;
  delivery: number;
  totalCod: number;
}

interface DbAbandonedCheckoutRow {
  id: string;
  checkout_session_id: string;
  phone: string;
  name: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  items: AbandonedCheckoutItem[] | null;
  product_amount: number;
  delivery: number;
  total_cod: number;
  status: AbandonedCheckoutStatus;
  contacted: boolean;
  contacted_at: string | null;
  order_id: string | null;
  order_number: string | null;
  converted_at: string | null;
  first_seen_at: string;
  last_updated_at: string;
}

interface DbFormSubmissionAbandonedRow {
  id: string;
  source_path: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  payload: Record<string, unknown> | null;
  status: 'new' | 'reviewed' | 'archived';
  created_at: string;
}

const FALLBACK_FORM_TYPE = 'abandoned_checkout';
const inMemoryAbandoned = new Map<string, StoredAbandonedCheckout>();

function isMissingTableError(err: { code?: string; message?: string } | null): boolean {
  if (!err) return false;
  return (
    err.code === 'PGRST205' ||
    err.code === '42P01' ||
    (err.message || '').includes('abandoned_checkouts')
  );
}

function mapDedicatedRow(row: DbAbandonedCheckoutRow): StoredAbandonedCheckout {
  return {
    id: row.id,
    checkoutSessionId: row.checkout_session_id,
    phone: row.phone,
    name: row.name || '',
    email: row.email || undefined,
    address: row.address || '',
    city: row.city || '',
    items: Array.isArray(row.items) ? row.items : [],
    productAmount: Number(row.product_amount) || 0,
    delivery: Number(row.delivery) || 0,
    totalCod: Number(row.total_cod) || 0,
    status: row.status,
    contacted: Boolean(row.contacted),
    contactedAt: row.contacted_at || undefined,
    orderId: row.order_id || undefined,
    orderNumber: row.order_number || undefined,
    convertedAt: row.converted_at || undefined,
    firstSeenAt: row.first_seen_at,
    lastUpdatedAt: row.last_updated_at,
  };
}

function mapFallbackRow(row: DbFormSubmissionAbandonedRow): StoredAbandonedCheckout {
  const p = (row.payload || {}) as Record<string, unknown>;
  return {
    id: row.id,
    checkoutSessionId: String(p.checkoutSessionId || row.source_path || row.id),
    phone: String(p.phone || row.phone || ''),
    name: String(p.name ?? row.name ?? ''),
    email: (p.email as string | undefined) || row.email || undefined,
    address: String(p.address ?? ''),
    city: String(p.city ?? ''),
    items: Array.isArray(p.items) ? (p.items as AbandonedCheckoutItem[]) : [],
    productAmount: Number(p.productAmount) || 0,
    delivery: Number(p.delivery) || 0,
    totalCod: Number(p.totalCod) || 0,
    status: p.status === 'converted' || row.status === 'archived' ? 'converted' : 'abandoned',
    contacted: Boolean(p.contacted),
    contactedAt: (p.contactedAt as string | undefined) || undefined,
    orderId: (p.orderId as string | undefined) || undefined,
    orderNumber: (p.orderNumber as string | undefined) || undefined,
    convertedAt: (p.convertedAt as string | undefined) || undefined,
    firstSeenAt: String(p.firstSeenAt || row.created_at),
    lastUpdatedAt: String(p.lastUpdatedAt || row.created_at),
  };
}

function buildFallbackPayload(record: StoredAbandonedCheckout): Record<string, unknown> {
  return {
    checkoutSessionId: record.checkoutSessionId,
    phone: record.phone,
    name: record.name,
    email: record.email || null,
    address: record.address,
    city: record.city,
    items: record.items,
    productAmount: record.productAmount,
    delivery: record.delivery,
    totalCod: record.totalCod,
    status: record.status,
    contacted: record.contacted,
    contactedAt: record.contactedAt || null,
    orderId: record.orderId || null,
    orderNumber: record.orderNumber || null,
    convertedAt: record.convertedAt || null,
    firstSeenAt: record.firstSeenAt,
    lastUpdatedAt: record.lastUpdatedAt,
  };
}

async function broadcastAbandonedChange(
  supabase: ReturnType<typeof createAdminClient>,
  payload: {
    type: 'upserted' | 'converted' | 'contacted' | 'deleted';
    checkoutSessionId?: string;
  }
) {
  if (!supabase) return;
  const channel = supabase.channel(ORDERS_REALTIME_CHANNEL);
  try {
    await channel.httpSend(ABANDONED_REALTIME_EVENT, payload);
  } catch (err) {
    console.error('Supabase abandoned realtime broadcast error:', err);
  } finally {
    await supabase.removeChannel(channel).catch(() => {});
  }
}

/**
 * Creates or updates an abandoned checkout record by checkoutSessionId.
 * Never creates duplicate rows for the same session and never overwrites a converted record.
 */
export async function upsertAbandonedCheckout(
  input: UpsertAbandonedCheckoutInput
): Promise<StoredAbandonedCheckout> {
  const now = new Date().toISOString();
  const cleanSessionId = input.checkoutSessionId.trim();
  const cleanName = (input.name || '').trim();
  const cleanEmail = input.email?.trim() || undefined;
  const cleanAddress = (input.address || '').trim();
  const cleanCity = (input.city || '').trim();
  const cleanPhone = input.phone.trim();

  const supabase = createAdminClient();

  if (supabase) {
    try {
      // 1. Try dedicated abandoned_checkouts table first
      const { data: existing, error: fetchErr } = await supabase
        .from('abandoned_checkouts')
        .select('*')
        .eq('checkout_session_id', cleanSessionId)
        .maybeSingle();

      if (!isMissingTableError(fetchErr)) {
        if (existing && (existing as DbAbandonedCheckoutRow).status === 'converted') {
          return mapDedicatedRow(existing as DbAbandonedCheckoutRow);
        }

        const { data: upserted, error: upsertErr } = await supabase
          .from('abandoned_checkouts')
          .upsert(
            {
              checkout_session_id: cleanSessionId,
              phone: cleanPhone,
              name: cleanName,
              email: cleanEmail || null,
              address: cleanAddress,
              city: cleanCity,
              items: input.items,
              product_amount: input.productAmount,
              delivery: input.delivery,
              total_cod: input.totalCod,
              status: 'abandoned',
              first_seen_at:
                (existing as DbAbandonedCheckoutRow | null)?.first_seen_at || now,
              last_updated_at: now,
            },
            { onConflict: 'checkout_session_id' }
          )
          .select()
          .single();

        if (!upsertErr && upserted) {
          const mapped = mapDedicatedRow(upserted as DbAbandonedCheckoutRow);
          await broadcastAbandonedChange(supabase, {
            type: 'upserted',
            checkoutSessionId: mapped.checkoutSessionId,
          });
          return mapped;
        }
      } else {
        // 2. Fallback to persistent Supabase form_submissions table (if 0004 migration hasn't run yet)
        const { data: existingFb } = await supabase
          .from('form_submissions')
          .select('*')
          .eq('form_type', FALLBACK_FORM_TYPE)
          .eq('source_path', cleanSessionId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (existingFb) {
          const prev = mapFallbackRow(existingFb as DbFormSubmissionAbandonedRow);
          if (prev.status === 'converted') {
            return prev;
          }

          const updatedRecord: StoredAbandonedCheckout = {
            ...prev,
            phone: cleanPhone,
            name: cleanName,
            email: cleanEmail,
            address: cleanAddress,
            city: cleanCity,
            items: input.items,
            productAmount: input.productAmount,
            delivery: input.delivery,
            totalCod: input.totalCod,
            lastUpdatedAt: now,
          };

          const { data: savedRow, error: updErr } = await supabase
            .from('form_submissions')
            .update({
              name: cleanName || null,
              email: cleanEmail || null,
              phone: cleanPhone,
              payload: buildFallbackPayload(updatedRecord),
            })
            .eq('id', prev.id)
            .select()
            .single();

          if (!updErr && savedRow) {
            const mapped = mapFallbackRow(savedRow as DbFormSubmissionAbandonedRow);
            await broadcastAbandonedChange(supabase, {
              type: 'upserted',
              checkoutSessionId: mapped.checkoutSessionId,
            });
            return mapped;
          }
        } else {
          const newRecord: StoredAbandonedCheckout = {
            id: '',
            checkoutSessionId: cleanSessionId,
            phone: cleanPhone,
            name: cleanName,
            email: cleanEmail,
            address: cleanAddress,
            city: cleanCity,
            items: input.items,
            productAmount: input.productAmount,
            delivery: input.delivery,
            totalCod: input.totalCod,
            status: 'abandoned',
            contacted: false,
            firstSeenAt: now,
            lastUpdatedAt: now,
          };

          const { data: insertedRow, error: insErr } = await supabase
            .from('form_submissions')
            .insert({
              form_type: FALLBACK_FORM_TYPE,
              source_path: cleanSessionId,
              name: cleanName || null,
              email: cleanEmail || null,
              phone: cleanPhone,
              subject: `Abandoned Checkout · ${cleanPhone}`,
              payload: buildFallbackPayload(newRecord),
              status: 'new',
            })
            .select()
            .single();

          if (!insErr && insertedRow) {
            const mapped = mapFallbackRow(insertedRow as DbFormSubmissionAbandonedRow);
            await broadcastAbandonedChange(supabase, {
              type: 'upserted',
              checkoutSessionId: mapped.checkoutSessionId,
            });
            return mapped;
          }
        }
      }
    } catch (err) {
      console.error('upsertAbandonedCheckout Supabase failed:', err);
    }
  }

  // 3. In-memory fallback (for offline dev)
  const existingMem = inMemoryAbandoned.get(cleanSessionId);
  if (existingMem && existingMem.status === 'converted') {
    return existingMem;
  }

  const memRecord: StoredAbandonedCheckout = {
    id: existingMem?.id || `abn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    checkoutSessionId: cleanSessionId,
    phone: cleanPhone,
    name: cleanName,
    email: cleanEmail,
    address: cleanAddress,
    city: cleanCity,
    items: input.items,
    productAmount: input.productAmount,
    delivery: input.delivery,
    totalCod: input.totalCod,
    status: 'abandoned',
    contacted: existingMem?.contacted || false,
    contactedAt: existingMem?.contactedAt,
    firstSeenAt: existingMem?.firstSeenAt || now,
    lastUpdatedAt: now,
  };
  inMemoryAbandoned.set(cleanSessionId, memRecord);
  return memRecord;
}

/** Lists active abandoned checkouts only (converted records are strictly excluded). */
export async function getActiveAbandonedCheckouts(): Promise<StoredAbandonedCheckout[]> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('abandoned_checkouts')
        .select('*')
        .eq('status', 'abandoned')
        .order('last_updated_at', { ascending: false });

      if (!isMissingTableError(error) && !error && Array.isArray(data)) {
        return (data as DbAbandonedCheckoutRow[]).map(mapDedicatedRow);
      }

      if (isMissingTableError(error)) {
        const { data: fbRows, error: fbErr } = await supabase
          .from('form_submissions')
          .select('*')
          .eq('form_type', FALLBACK_FORM_TYPE)
          .neq('status', 'archived')
          .order('created_at', { ascending: false });

        if (!fbErr && Array.isArray(fbRows)) {
          return (fbRows as DbFormSubmissionAbandonedRow[])
            .map(mapFallbackRow)
            .filter((item) => item.status === 'abandoned')
            .sort(
              (a, b) =>
                new Date(b.lastUpdatedAt).getTime() -
                new Date(a.lastUpdatedAt).getTime()
            );
        }
      }
    } catch (err) {
      console.error('getActiveAbandonedCheckouts failed:', err);
    }
  }

  return Array.from(inMemoryAbandoned.values())
    .filter((item) => item.status === 'abandoned')
    .sort(
      (a, b) =>
        new Date(b.lastUpdatedAt).getTime() - new Date(a.lastUpdatedAt).getTime()
    );
}

/**
 * Marks a checkout session (or recent matching abandoned checkout by phone) as converted
 * and links the created order ID and order number so it never stays in the abandoned list.
 */
export async function markAbandonedCheckoutConverted(params: {
  checkoutSessionId?: string;
  phone: string;
  orderId: string;
  orderNumber: string;
}): Promise<boolean> {
  const now = new Date().toISOString();
  const cleanSessionId = params.checkoutSessionId?.trim();
  const normalizedTargetPhone = normalizePhoneForWhatsApp(params.phone);
  const supabase = createAdminClient();
  let updated = false;

  if (supabase) {
    try {
      const { data: existingRows, error } = await supabase
        .from('abandoned_checkouts')
        .select('*')
        .eq('status', 'abandoned');

      if (!isMissingTableError(error) && !error && Array.isArray(existingRows)) {
        const matches = (existingRows as DbAbandonedCheckoutRow[]).filter(
          (row) =>
            (cleanSessionId && row.checkout_session_id === cleanSessionId) ||
            (normalizedTargetPhone &&
              normalizePhoneForWhatsApp(row.phone) === normalizedTargetPhone)
        );

        for (const match of matches) {
          await supabase
            .from('abandoned_checkouts')
            .update({
              status: 'converted',
              order_id: params.orderId,
              order_number: params.orderNumber,
              converted_at: now,
              last_updated_at: now,
            })
            .eq('id', match.id);
          updated = true;
        }
      } else if (isMissingTableError(error)) {
        const { data: fbRows, error: fbErr } = await supabase
          .from('form_submissions')
          .select('*')
          .eq('form_type', FALLBACK_FORM_TYPE)
          .neq('status', 'archived');

        if (!fbErr && Array.isArray(fbRows)) {
          for (const raw of fbRows as DbFormSubmissionAbandonedRow[]) {
            const mapped = mapFallbackRow(raw);
            const isMatch =
              mapped.status === 'abandoned' &&
              ((cleanSessionId && mapped.checkoutSessionId === cleanSessionId) ||
                (normalizedTargetPhone &&
                  normalizePhoneForWhatsApp(mapped.phone) === normalizedTargetPhone));

            if (!isMatch) continue;

            const converted: StoredAbandonedCheckout = {
              ...mapped,
              status: 'converted',
              orderId: params.orderId,
              orderNumber: params.orderNumber,
              convertedAt: now,
              lastUpdatedAt: now,
            };

            await supabase
              .from('form_submissions')
              .update({
                status: 'archived',
                payload: buildFallbackPayload(converted),
              })
              .eq('id', raw.id);
            updated = true;
          }
        }
      }

      if (updated) {
        await broadcastAbandonedChange(supabase, {
          type: 'converted',
          checkoutSessionId: cleanSessionId,
        });
        return true;
      }
    } catch (err) {
      console.error('markAbandonedCheckoutConverted failed:', err);
    }
  }

  for (const [key, item] of inMemoryAbandoned.entries()) {
    if (
      item.status === 'abandoned' &&
      ((cleanSessionId && key === cleanSessionId) ||
        (normalizedTargetPhone &&
          normalizePhoneForWhatsApp(item.phone) === normalizedTargetPhone))
    ) {
      inMemoryAbandoned.set(key, {
        ...item,
        status: 'converted',
        orderId: params.orderId,
        orderNumber: params.orderNumber,
        convertedAt: now,
        lastUpdatedAt: now,
      });
      updated = true;
    }
  }

  return updated;
}

/** Updates the manual "Contacted" state on an abandoned checkout record. */
export async function setAbandonedCheckoutContacted(
  id: string,
  contacted: boolean
): Promise<StoredAbandonedCheckout | null> {
  const now = new Date().toISOString();
  const contactedAt = contacted ? now : null;
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('abandoned_checkouts')
        .update({
          contacted,
          contacted_at: contactedAt,
        })
        .eq('id', id)
        .select()
        .single();

      if (!isMissingTableError(error) && !error && data) {
        const mapped = mapDedicatedRow(data as DbAbandonedCheckoutRow);
        await broadcastAbandonedChange(supabase, {
          type: 'contacted',
          checkoutSessionId: mapped.checkoutSessionId,
        });
        return mapped;
      }

      if (isMissingTableError(error)) {
        const { data: fbRow, error: fbErr } = await supabase
          .from('form_submissions')
          .select('*')
          .eq('id', id)
          .eq('form_type', FALLBACK_FORM_TYPE)
          .maybeSingle();

        if (!fbErr && fbRow) {
          const mapped = mapFallbackRow(fbRow as DbFormSubmissionAbandonedRow);
          const next: StoredAbandonedCheckout = {
            ...mapped,
            contacted,
            contactedAt: contactedAt || undefined,
          };
          const { data: savedRow, error: updErr } = await supabase
            .from('form_submissions')
            .update({
              status: contacted ? 'reviewed' : 'new',
              payload: buildFallbackPayload(next),
            })
            .eq('id', id)
            .select()
            .single();

          if (!updErr && savedRow) {
            const resMapped = mapFallbackRow(savedRow as DbFormSubmissionAbandonedRow);
            await broadcastAbandonedChange(supabase, {
              type: 'contacted',
              checkoutSessionId: resMapped.checkoutSessionId,
            });
            return resMapped;
          }
        }
      }
    } catch (err) {
      console.error('setAbandonedCheckoutContacted failed:', err);
    }
  }

  for (const [key, item] of inMemoryAbandoned.entries()) {
    if (item.id === id) {
      const next: StoredAbandonedCheckout = {
        ...item,
        contacted,
        contactedAt: contactedAt || undefined,
      };
      inMemoryAbandoned.set(key, next);
      return next;
    }
  }

  return null;
}

/** Deletes an abandoned checkout record by ID (used for admin cleanup / removing test data). */
export async function deleteAbandonedCheckout(id: string): Promise<boolean> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { error } = await supabase
        .from('abandoned_checkouts')
        .delete()
        .eq('id', id);

      if (!isMissingTableError(error) && !error) {
        await broadcastAbandonedChange(supabase, { type: 'deleted' });
        return true;
      }

      if (isMissingTableError(error)) {
        const { error: fbErr } = await supabase
          .from('form_submissions')
          .delete()
          .eq('id', id)
          .eq('form_type', FALLBACK_FORM_TYPE);

        if (!fbErr) {
          await broadcastAbandonedChange(supabase, { type: 'deleted' });
          return true;
        }
      }
    } catch (err) {
      console.error('deleteAbandonedCheckout failed:', err);
    }
  }

  for (const [key, item] of inMemoryAbandoned.entries()) {
    if (item.id === id) {
      inMemoryAbandoned.delete(key);
      return true;
    }
  }

  return false;
}
