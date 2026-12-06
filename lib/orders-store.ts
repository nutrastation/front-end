import { createAdminClient } from './supabase/admin';
import {
  ORDERS_REALTIME_CHANNEL,
  ORDERS_REALTIME_EVENT,
} from './realtime-constants';

export function isOrdersDatabaseConnected(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

async function broadcastOrderChange(
  supabase: ReturnType<typeof createAdminClient>,
  payload: {
    type: 'created' | 'status_updated';
    orderNumber?: string;
    orderId?: string;
  }
) {
  if (!supabase) return;
  const channel = supabase.channel(ORDERS_REALTIME_CHANNEL);
  try {
    await channel.httpSend(ORDERS_REALTIME_EVENT, payload);
  } catch (err) {
    console.error('Supabase realtime broadcast error:', err);
  } finally {
    await supabase.removeChannel(channel).catch(() => {});
  }
}

export interface StoredOrder {
  id: string;
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled' | 'returned';
  paymentMethod: string;
  phone: string;
  email?: string;
  firstName: string;
  lastName?: string;
  address: string;
  address2?: string;
  city: string;
  postalCode?: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  discountCode?: string;
  notes?: string;
  estimatedDelivery: string;
  createdAt: string;
  items: {
    productId: string;
    variantId: string;
    name: string;
    variantLabel: string;
    unitPrice: number;
    qty: number;
  }[];
}

interface DbOrderItem {
  product_id: string;
  variant_id: string;
  name: string;
  variant_label: string;
  unit_price: number;
  qty: number;
}

interface DbOrder {
  id: string;
  order_number: string;
  status: StoredOrder['status'];
  payment_method: string;
  phone: string;
  email?: string;
  first_name: string;
  last_name?: string;
  address: string;
  address2?: string;
  city: string;
  postal_code?: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  discount_code?: string;
  notes?: string;
  estimated_delivery?: string;
  created_at: string;
  order_items?: DbOrderItem[];
}

function mapDbOrder(o: DbOrder): StoredOrder {
  return {
    id: o.id,
    orderNumber: o.order_number,
    status: o.status,
    paymentMethod: o.payment_method,
    phone: o.phone,
    email: o.email,
    firstName: o.first_name,
    lastName: o.last_name,
    address: o.address,
    address2: o.address2,
    city: o.city,
    postalCode: o.postal_code,
    subtotal: o.subtotal,
    discount: o.discount,
    shipping: o.shipping,
    total: o.total,
    discountCode: o.discount_code,
    notes: o.notes,
    estimatedDelivery: o.estimated_delivery || '2 to 5 working days',
    createdAt: o.created_at,
    items: (o.order_items || []).map((i) => ({
      productId: i.product_id,
      variantId: i.variant_id,
      name: i.name,
      variantLabel: i.variant_label,
      unitPrice: i.unit_price,
      qty: i.qty,
    })),
  };
}

// In-memory fallback sequence & store only when Supabase is not configured
let orderCounter = 1001;
const inMemoryOrders: StoredOrder[] = [];

export async function createOrder(
  data: Omit<StoredOrder, 'id' | 'orderNumber' | 'createdAt' | 'estimatedDelivery'> & {
    estimatedDelivery?: string;
  }
): Promise<StoredOrder> {
  const supabase = createAdminClient();
  const estimatedDelivery = data.estimatedDelivery || '2 to 5 working days';

  if (supabase) {
    try {
      // Omit order_number so Postgres assigns sequential nextval('order_number_seq') -> NS1001, NS1002, ...
      const { data: dbOrder, error } = await supabase
        .from('orders')
        .insert({
          status: data.status,
          payment_method: data.paymentMethod,
          phone: data.phone,
          email: data.email || null,
          first_name: data.firstName,
          last_name: data.lastName || null,
          address: data.address,
          address2: data.address2 || null,
          city: data.city,
          postal_code: data.postalCode || null,
          subtotal: Math.round(data.subtotal),
          discount: Math.round(data.discount),
          shipping: Math.round(data.shipping),
          total: Math.round(data.total),
          discount_code: data.discountCode || null,
          notes: data.notes || null,
          estimated_delivery: estimatedDelivery,
        })
        .select()
        .single();

      if (error || !dbOrder) {
        console.error('Supabase order insert error:', error);
        throw new Error(error?.message || 'Failed to save order to database');
      }

      const orderItemsToInsert = data.items.map((item) => ({
        order_id: dbOrder.id,
        product_id: item.productId,
        variant_id: item.variantId,
        name: item.name,
        variant_label: item.variantLabel,
        unit_price: Math.round(item.unitPrice),
        qty: Math.max(1, Math.round(item.qty)),
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItemsToInsert);

      if (itemsError) {
        console.error('Supabase order_items insert error:', itemsError);
      }

      await broadcastOrderChange(supabase, {
        type: 'created',
        orderNumber: dbOrder.order_number,
        orderId: dbOrder.id,
      });

      return {
        ...data,
        id: dbOrder.id,
        orderNumber: dbOrder.order_number,
        estimatedDelivery: dbOrder.estimated_delivery || estimatedDelivery,
        createdAt: dbOrder.created_at,
      };
    } catch (e) {
      console.error('Supabase order creation failed, falling back to memory:', e);
    }
  }

  const orderNumber = `NS${orderCounter++}`;
  const now = new Date().toISOString();
  const id = `ord-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  const fallbackOrder: StoredOrder = {
    ...data,
    id,
    orderNumber,
    estimatedDelivery,
    createdAt: now,
  };

  inMemoryOrders.unshift(fallbackOrder);
  return fallbackOrder;
}

export async function getAllOrders(): Promise<StoredOrder[]> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { data: dbOrders, error } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false });

      if (!error && dbOrders) {
        return (dbOrders as unknown as DbOrder[]).map(mapDbOrder);
      }
    } catch (e) {
      console.error('Supabase fetch orders error:', e);
    }
  }

  return inMemoryOrders;
}

export async function getOrderByNumber(orderNumber: string): Promise<StoredOrder | null> {
  const normalized = orderNumber.trim().toUpperCase();
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { data: dbOrder, error } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('order_number', normalized)
        .maybeSingle();

      if (!error && dbOrder) {
        return mapDbOrder(dbOrder as unknown as DbOrder);
      }
    } catch (e) {
      console.error('Supabase fetch order by number error:', e);
    }
  }

  return (
    inMemoryOrders.find((o) => o.orderNumber.toUpperCase() === normalized) ||
    null
  );
}

export async function updateOrderStatus(
  orderId: string,
  status: StoredOrder['status']
): Promise<boolean> {
  const supabase = createAdminClient();
  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      orderId
    );

  if (supabase) {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq(isUuid ? 'id' : 'order_number', orderId);
      if (!error) {
        await broadcastOrderChange(supabase, {
          type: 'status_updated',
          orderId,
        });
        return true;
      }
    } catch (e) {
      console.error('Supabase update order status error:', e);
    }
  }

  const order = inMemoryOrders.find(
    (o) => o.id === orderId || o.orderNumber === orderId
  );
  if (order) {
    order.status = status;
    return true;
  }
  return false;
}
