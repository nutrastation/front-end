import { createAdminClient } from './supabase/admin';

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
  created_at: string;
  order_items?: DbOrderItem[];
}

// In-memory fallback sequence & store for development/preview when Supabase is not connected
let orderCounter = 1001;
const inMemoryOrders: StoredOrder[] = [];

export async function createOrder(
  data: Omit<StoredOrder, 'id' | 'orderNumber' | 'createdAt'>
): Promise<StoredOrder> {
  const supabase = createAdminClient();

  const orderNumber = `NS${orderCounter++}`;
  const now = new Date().toISOString();
  const id = `ord-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  const newOrder: StoredOrder = {
    ...data,
    id,
    orderNumber,
    createdAt: now,
  };

  if (supabase) {
    try {
      const { data: dbOrder, error } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          status: newOrder.status,
          payment_method: newOrder.paymentMethod,
          phone: newOrder.phone,
          email: newOrder.email,
          first_name: newOrder.firstName,
          last_name: newOrder.lastName,
          address: newOrder.address,
          address2: newOrder.address2,
          city: newOrder.city,
          postal_code: newOrder.postalCode,
          subtotal: newOrder.subtotal,
          discount: newOrder.discount,
          shipping: newOrder.shipping,
          total: newOrder.total,
          discount_code: newOrder.discountCode,
          notes: newOrder.notes,
        })
        .select()
        .single();

      if (!error && dbOrder) {
        newOrder.id = dbOrder.id;

        const orderItemsToInsert = newOrder.items.map((item) => ({
          order_id: dbOrder.id,
          product_id: item.productId,
          variant_id: item.variantId,
          name: item.name,
          variant_label: item.variantLabel,
          unit_price: item.unitPrice,
          qty: item.qty,
        }));

        await supabase.from('order_items').insert(orderItemsToInsert);
      }
    } catch (e) {
      console.error('Supabase order insert error (falling back to memory):', e);
    }
  }

  inMemoryOrders.unshift(newOrder);
  return newOrder;
}

export async function getAllOrders(): Promise<StoredOrder[]> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      const { data: dbOrders } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false });

      if (dbOrders && dbOrders.length > 0) {
        return (dbOrders as unknown as DbOrder[]).map((o) => ({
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
          createdAt: o.created_at,
          items: (o.order_items || []).map((i) => ({
            productId: i.product_id,
            variantId: i.variant_id,
            name: i.name,
            variantLabel: i.variant_label,
            unitPrice: i.unit_price,
            qty: i.qty,
          })),
        }));
      }
    } catch (e) {
      console.error('Supabase fetch orders error:', e);
    }
  }

  return inMemoryOrders;
}

export async function getOrderByNumber(orderNumber: string): Promise<StoredOrder | null> {
  const all = await getAllOrders();
  return all.find((o) => o.orderNumber === orderNumber) || null;
}

export async function updateOrderStatus(
  orderId: string,
  status: StoredOrder['status']
): Promise<boolean> {
  const supabase = createAdminClient();

  if (supabase) {
    try {
      await supabase.from('orders').update({ status }).eq('id', orderId);
    } catch (e) {
      console.error('Supabase update order status error:', e);
    }
  }

  const order = inMemoryOrders.find((o) => o.id === orderId || o.orderNumber === orderId);
  if (order) {
    order.status = status;
    return true;
  }
  return false;
}
