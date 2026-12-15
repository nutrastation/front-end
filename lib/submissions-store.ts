import { createAdminClient } from './supabase/admin';
import {
  ORDERS_REALTIME_CHANNEL,
  SUBMISSIONS_REALTIME_EVENT,
} from './realtime-constants';

export type SubmissionStatus = 'new' | 'reviewed' | 'archived';

export interface StoredFormSubmission {
  id: string;
  formType: string;
  sourcePath?: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  payload: Record<string, unknown>;
  status: SubmissionStatus;
  createdAt: string;
}

export interface CreateFormSubmissionInput {
  formType: string;
  sourcePath?: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  payload?: Record<string, unknown>;
  status?: SubmissionStatus;
}

interface DbFormSubmission {
  id: string;
  form_type: string;
  source_path: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string | null;
  payload: Record<string, unknown> | null;
  status: SubmissionStatus;
  created_at: string;
}

interface DbSubscriberRow {
  id: string;
  email: string;
  created_at: string;
}

interface DbLegacyOrderRow {
  id: string;
  order_number: string;
  first_name: string;
  last_name: string | null;
  phone: string;
  email: string | null;
  address: string;
  address2: string | null;
  city: string;
  postal_code: string | null;
  notes: string | null;
  discount_code: string | null;
  total: number;
  created_at: string;
  order_items?: {
    name: string;
    variant_label: string;
    unit_price: number;
    qty: number;
  }[];
}

function mapDbSubmission(row: DbFormSubmission): StoredFormSubmission {
  return {
    id: row.id,
    formType: row.form_type,
    sourcePath: row.source_path ?? undefined,
    name: row.name ?? undefined,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined,
    subject: row.subject ?? undefined,
    message: row.message ?? undefined,
    payload: row.payload && typeof row.payload === 'object' ? row.payload : {},
    status: row.status,
    createdAt: row.created_at,
  };
}

async function broadcastSubmissionChange(
  supabase: ReturnType<typeof createAdminClient>,
  payload: {
    type: 'created' | 'status_updated';
    formType?: string;
    submissionId?: string;
  }
) {
  if (!supabase) return;
  const channel = supabase.channel(ORDERS_REALTIME_CHANNEL);
  try {
    await channel.httpSend(SUBMISSIONS_REALTIME_EVENT, payload);
  } catch (err) {
    console.error('Supabase submission realtime broadcast error:', err);
  } finally {
    await supabase.removeChannel(channel).catch(() => {});
  }
}

const inMemorySubmissions: StoredFormSubmission[] = [];

/** Records any website form submission into Supabase and emits a realtime ping. */
export async function recordFormSubmission(
  input: CreateFormSubmissionInput
): Promise<StoredFormSubmission> {
  const supabase = createAdminClient();
  const cleanPayload = input.payload ? { ...input.payload } : {};
  const status: SubmissionStatus = input.status ?? 'new';

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('form_submissions')
        .insert({
          form_type: input.formType,
          source_path: input.sourcePath || null,
          name: input.name || null,
          email: input.email || null,
          phone: input.phone || null,
          subject: input.subject || null,
          message: input.message || null,
          payload: cleanPayload,
          status,
        })
        .select()
        .single();

      if (error || !data) {
        console.error('Supabase form_submissions insert error:', error);
      } else {
        const mapped = mapDbSubmission(data as DbFormSubmission);
        await broadcastSubmissionChange(supabase, {
          type: 'created',
          formType: mapped.formType,
          submissionId: mapped.id,
        });
        return mapped;
      }
    } catch (err) {
      console.error('Supabase recordFormSubmission failed:', err);
    }
  }

  const fallback: StoredFormSubmission = {
    id: `sub-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    formType: input.formType,
    sourcePath: input.sourcePath,
    name: input.name,
    email: input.email,
    phone: input.phone,
    subject: input.subject,
    message: input.message,
    payload: cleanPayload,
    status,
    createdAt: new Date().toISOString(),
  };

  inMemorySubmissions.unshift(fallback);
  return fallback;
}

/** Fetches all stored form submissions, backfilling legacy subscribers/orders not yet logged. */
export async function getAllFormSubmissions(): Promise<StoredFormSubmission[]> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const [submissionsRes, subscribersRes, ordersRes] = await Promise.all([
        supabase
          .from('form_submissions')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('subscribers')
          .select('id, email, created_at')
          .order('created_at', { ascending: false }),
        supabase
          .from('orders')
          .select(
            'id, order_number, first_name, last_name, phone, email, address, address2, city, postal_code, notes, discount_code, total, created_at, order_items(name, variant_label, unit_price, qty)'
          )
          .order('created_at', { ascending: false }),
      ]);

      if (submissionsRes.error) {
        console.error('Supabase form_submissions fetch error:', submissionsRes.error);
      }

      const stored = ((submissionsRes.data as DbFormSubmission[] | null) || [])
        .filter((row) => row.form_type !== 'abandoned_checkout')
        .map(mapDbSubmission);

      const trackedNewsletterEmails = new Set(
        stored
          .filter((s) => s.formType === 'newsletter' && s.email)
          .map((s) => s.email!.trim().toLowerCase())
      );

      const trackedOrderNumbers = new Set(
        stored
          .filter((s) => s.formType === 'checkout')
          .map((s) => String(s.payload?.orderNumber || '').trim())
          .filter(Boolean)
      );

      const merged: StoredFormSubmission[] = [...stored];

      for (const sub of (subscribersRes.data as DbSubscriberRow[] | null) || []) {
        const normalizedEmail = sub.email?.trim().toLowerCase();
        if (!normalizedEmail || trackedNewsletterEmails.has(normalizedEmail)) {
          continue;
        }
        trackedNewsletterEmails.add(normalizedEmail);
        merged.push({
          id: `legacy-sub:${sub.id}`,
          formType: 'newsletter',
          sourcePath: '/',
          email: sub.email,
          subject: '20% Off Newsletter Signup',
          payload: {
            email: sub.email,
            source: 'subscribers_legacy',
          },
          status: 'new',
          createdAt: sub.created_at,
        });
      }

      for (const ord of (ordersRes.data as DbLegacyOrderRow[] | null) || []) {
        if (!ord.order_number || trackedOrderNumbers.has(ord.order_number)) {
          continue;
        }
        trackedOrderNumbers.add(ord.order_number);
        const fullName = [ord.first_name, ord.last_name].filter(Boolean).join(' ');
        merged.push({
          id: `legacy-ord:${ord.id}`,
          formType: 'checkout',
          sourcePath: '/checkout',
          name: fullName,
          email: ord.email ?? undefined,
          phone: ord.phone,
          subject: `Checkout Order ${ord.order_number}`,
          message: ord.notes ?? undefined,
          payload: {
            orderNumber: ord.order_number,
            firstName: ord.first_name,
            lastName: ord.last_name || undefined,
            phone: ord.phone,
            email: ord.email || undefined,
            address: ord.address,
            address2: ord.address2 || undefined,
            city: ord.city,
            postalCode: ord.postal_code || undefined,
            discountCode: ord.discount_code || undefined,
            notes: ord.notes || undefined,
            total: ord.total,
            items: (ord.order_items || []).map((i) => ({
              name: i.name,
              variantLabel: i.variant_label,
              unitPrice: i.unit_price,
              qty: i.qty,
            })),
          },
          status: 'reviewed',
          createdAt: ord.created_at,
        });
      }

      merged.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      return merged;
    } catch (err) {
      console.error('Supabase getAllFormSubmissions failed:', err);
    }
  }

  return inMemorySubmissions;
}

/** Updates a form submission review status, materializing legacy entries when needed. */
export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus
): Promise<StoredFormSubmission | null> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      if (id.startsWith('legacy-sub:') || id.startsWith('legacy-ord:')) {
        const all = await getAllFormSubmissions();
        const match = all.find((item) => item.id === id);
        if (!match) return null;

        const { data: inserted, error: insertErr } = await supabase
          .from('form_submissions')
          .insert({
            form_type: match.formType,
            source_path: match.sourcePath || null,
            name: match.name || null,
            email: match.email || null,
            phone: match.phone || null,
            subject: match.subject || null,
            message: match.message || null,
            payload: match.payload,
            status,
            created_at: match.createdAt,
          })
          .select()
          .single();

        if (insertErr || !inserted) return null;
        const mapped = mapDbSubmission(inserted as DbFormSubmission);
        await broadcastSubmissionChange(supabase, {
          type: 'status_updated',
          formType: mapped.formType,
          submissionId: mapped.id,
        });
        return mapped;
      }

      const { data, error } = await supabase
        .from('form_submissions')
        .update({ status })
        .eq('id', id)
        .select()
        .single();

      if (error || !data) {
        return null;
      }

      const mapped = mapDbSubmission(data as DbFormSubmission);
      if (mapped.formType === 'review' && mapped.payload?.reviewId) {
        const shouldApprove = status !== 'archived';
        await supabase
          .from('reviews')
          .update({ approved: shouldApprove })
          .eq('id', String(mapped.payload.reviewId));
      }

      await broadcastSubmissionChange(supabase, {
        type: 'status_updated',
        formType: mapped.formType,
        submissionId: mapped.id,
      });
      return mapped;
    } catch (err) {
      console.error('Supabase updateSubmissionStatus failed:', err);
      return null;
    }
  }

  const target = inMemorySubmissions.find((s) => s.id === id);
  if (!target) return null;
  target.status = status;
  return target;
}
