'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  RefreshCw,
  Download,
  MessageCircle,
  Eye,
  Inbox,
  BellRing,
  X,
  AlertTriangle,
  FileText,
  ShoppingBag,
  ShoppingCart,
} from 'lucide-react';
import type { StoredOrder } from '@/lib/orders-store';
import type { StoredFormSubmission } from '@/lib/submissions-store';
import type { StoredAbandonedCheckout } from '@/lib/abandoned-checkout';
import { createClient as createSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  ORDERS_REALTIME_CHANNEL,
  ORDERS_REALTIME_EVENT,
  SUBMISSIONS_REALTIME_EVENT,
  ABANDONED_REALTIME_EVENT,
} from '@/lib/realtime-constants';
import { formatPKR } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { OrderDetailContent } from './OrderDetailContent';
import { SubmissionsTabPanel } from './SubmissionsTabPanel';
import { AbandonedCheckoutsTabPanel } from './AbandonedCheckoutsTabPanel';
import {
  ORDER_STATUS_CONFIG,
  ORDER_STATUS_LIST,
  formatOrderShortDatePKT,
  formatOrderDateTimePKT,
  getTotalUnits,
  buildCustomerWhatsAppUrl,
} from './order-helpers';

interface OrdersPortalClientProps {
  initialOrders: StoredOrder[];
  initialSubmissions?: StoredFormSubmission[];
  initialAbandonedCheckouts?: StoredAbandonedCheckout[];
  databaseConnected?: boolean;
}

export function OrdersPortalClient({
  initialOrders,
  initialSubmissions = [],
  initialAbandonedCheckouts = [],
  databaseConnected = true,
}: OrdersPortalClientProps) {
  const [portalSection, setPortalSection] = useState<
    'orders' | 'abandoned' | 'submissions'
  >('orders');
  const [orders, setOrders] = useState<StoredOrder[]>(initialOrders);
  const [submissions, setSubmissions] =
    useState<StoredFormSubmission[]>(initialSubmissions);
  const [abandonedCheckouts, setAbandonedCheckouts] = useState<
    StoredAbandonedCheckout[]
  >(initialAbandonedCheckouts);
  const [dbConnected, setDbConnected] = useState<boolean>(databaseConnected);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<StoredOrder | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [realtimeStatus, setRealtimeStatus] = useState<
    'connecting' | 'live' | 'polling'
  >('connecting');
  const [latestAlertOrder, setLatestAlertOrder] = useState<StoredOrder | null>(
    null
  );
  const [latestAlertSubmission, setLatestAlertSubmission] =
    useState<StoredFormSubmission | null>(null);

  const knownOrderIdsRef = useRef<Set<string>>(
    new Set(initialOrders.map((o) => o.id))
  );
  const knownSubmissionIdsRef = useRef<Set<string>>(
    new Set(initialSubmissions.map((s) => s.id))
  );
  const fetchingRef = useRef<boolean>(false);
  const submissionsFetchingRef = useRef<boolean>(false);
  const abandonedFetchingRef = useRef<boolean>(false);

  const fetchLatestOrders = useCallback(async (showSpinner = false) => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;
    if (showSpinner) setRefreshing(true);

    try {
      const res = await fetch('/api/adminportal/orders', {
        method: 'GET',
        cache: 'no-store',
      });

      if (res.status === 401) {
        window.location.assign('/adminportal/login?reason=timeout');
        return;
      }

      if (!res.ok) return;
      const data = await res.json();
      if (!data.success || !Array.isArray(data.orders)) return;

      if (typeof data.databaseConnected === 'boolean') {
        setDbConnected(data.databaseConnected);
      }

      const nextOrders = data.orders as StoredOrder[];

      // Detect newly arrived orders not yet seen in this session
      const newArrivals = nextOrders.filter(
        (o) => !knownOrderIdsRef.current.has(o.id)
      );
      for (const o of nextOrders) {
        knownOrderIdsRef.current.add(o.id);
      }

      if (newArrivals.length > 0) {
        setLatestAlertOrder(newArrivals[0]);
      }

      setOrders((prev) => {
        // When using temporary memory (no DB), merge instead of wiping with an empty lambda list
        if (data.databaseConnected === false) {
          const map = new Map<string, StoredOrder>();
          for (const o of nextOrders) map.set(o.id, o);
          for (const o of prev) {
            if (!map.has(o.id)) map.set(o.id, o);
          }
          return Array.from(map.values()).sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        }
        return nextOrders;
      });
      setSelectedOrder((prev) =>
        prev ? nextOrders.find((o) => o.id === prev.id) || prev : null
      );
    } catch {
      // Ignore transient network errors; next heartbeat/event will sync
    } finally {
      fetchingRef.current = false;
      if (showSpinner) setRefreshing(false);
    }
  }, []);

  const fetchLatestSubmissions = useCallback(async (showSpinner = false) => {
    if (submissionsFetchingRef.current) return;
    submissionsFetchingRef.current = true;
    if (showSpinner) setRefreshing(true);

    try {
      const res = await fetch('/api/adminportal/submissions', {
        method: 'GET',
        cache: 'no-store',
      });

      if (res.status === 401) {
        window.location.assign('/adminportal/login?reason=timeout');
        return;
      }

      if (!res.ok) return;
      const data = await res.json();
      if (!data.success || !Array.isArray(data.submissions)) return;

      const nextSubmissions = data.submissions as StoredFormSubmission[];
      const newArrivals = nextSubmissions.filter(
        (s) => !knownSubmissionIdsRef.current.has(s.id)
      );
      for (const s of nextSubmissions) {
        knownSubmissionIdsRef.current.add(s.id);
      }
      if (newArrivals.length > 0) {
        setLatestAlertSubmission(newArrivals[0]);
      }

      setSubmissions((prev) => {
        if (data.databaseConnected === false) {
          const map = new Map<string, StoredFormSubmission>();
          for (const s of nextSubmissions) map.set(s.id, s);
          for (const s of prev) {
            if (!map.has(s.id)) map.set(s.id, s);
          }
          return Array.from(map.values()).sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        }
        return nextSubmissions;
      });
    } catch {
      // Ignore transient network errors
    } finally {
      submissionsFetchingRef.current = false;
      if (showSpinner) setRefreshing(false);
    }
  }, []);

  const fetchLatestAbandonedCheckouts = useCallback(async (showSpinner = false) => {
    if (abandonedFetchingRef.current) return;
    abandonedFetchingRef.current = true;
    if (showSpinner) setRefreshing(true);

    try {
      const res = await fetch('/api/adminportal/abandoned-checkouts', {
        method: 'GET',
        cache: 'no-store',
      });

      if (res.status === 401) {
        window.location.assign('/adminportal/login?reason=timeout');
        return;
      }

      if (!res.ok) return;
      const data = await res.json();
      if (!data.success || !Array.isArray(data.abandonedCheckouts)) return;

      setAbandonedCheckouts(data.abandonedCheckouts as StoredAbandonedCheckout[]);
    } catch {
      // Ignore transient network errors
    } finally {
      abandonedFetchingRef.current = false;
      if (showSpinner) setRefreshing(false);
    }
  }, []);

  // Subscribe to Supabase Realtime broadcast channel + 15s fallback sync
  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let channel: ReturnType<NonNullable<typeof supabase>['channel']> | null =
      null;

    if (supabase) {
      channel = supabase
        .channel(ORDERS_REALTIME_CHANNEL)
        .on('broadcast', { event: ORDERS_REALTIME_EVENT }, () => {
          fetchLatestOrders(false);
          fetchLatestSubmissions(false);
          fetchLatestAbandonedCheckouts(false);
        })
        .on('broadcast', { event: SUBMISSIONS_REALTIME_EVENT }, () => {
          fetchLatestSubmissions(false);
        })
        .on('broadcast', { event: ABANDONED_REALTIME_EVENT }, () => {
          fetchLatestAbandonedCheckouts(false);
        })
        .subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            setRealtimeStatus('live');
          } else if (
            status === 'CHANNEL_ERROR' ||
            status === 'TIMED_OUT' ||
            status === 'CLOSED'
          ) {
            setRealtimeStatus('polling');
          }
        });
    } else {
      setRealtimeStatus('polling');
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchLatestOrders(false);
        fetchLatestSubmissions(false);
        fetchLatestAbandonedCheckouts(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    // Gentle 15s safety-net poll when visible (does NOT extend 10-min idle session)
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchLatestOrders(false);
        fetchLatestSubmissions(false);
        fetchLatestAbandonedCheckouts(false);
      }
    }, 15_000);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (supabase && channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [fetchLatestOrders, fetchLatestSubmissions, fetchLatestAbandonedCheckouts]);

  // Sync status edits immediately in local table state + modal
  const handleStatusUpdated = (
    orderId: string,
    nextStatus: StoredOrder['status']
  ) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    setSelectedOrder((prev) =>
      prev && prev.id === orderId ? { ...prev, status: nextStatus } : prev
    );
  };

  const handleRefresh = () => {
    fetchLatestOrders(true);
    fetchLatestSubmissions(true);
    fetchLatestAbandonedCheckouts(true);
  };

  const handleAbandonedUpdated = (updated: StoredAbandonedCheckout) => {
    setAbandonedCheckouts((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
  };

  const handleAbandonedDeleted = (id: string) => {
    setAbandonedCheckouts((prev) => prev.filter((r) => r.id !== id));
  };

  const uncontactedAbandonedCount = useMemo(
    () => abandonedCheckouts.filter((r) => !r.contacted).length,
    [abandonedCheckouts]
  );

  const handleSubmissionUpdated = (updated: StoredFormSubmission) => {
    setSubmissions((prev) => {
      const exists = prev.some((s) => s.id === updated.id);
      if (exists) {
        return prev.map((s) => (s.id === updated.id ? updated : s));
      }
      // Replace legacy synthetic entry if it was materialized cleanly
      return prev.map((s) =>
        (s.formType === updated.formType &&
          s.createdAt === updated.createdAt &&
          (s.email || '') === (updated.email || ''))
          ? updated
          : s
      );
    });
  };

  const newSubmissionsCount = useMemo(
    () => submissions.filter((s) => s.status === 'new').length,
    [submissions]
  );

  // Status counts for tabs
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: orders.length };
    for (const s of ORDER_STATUS_LIST) {
      counts[s] = 0;
    }
    for (const o of orders) {
      counts[o.status] = (counts[o.status] || 0) + 1;
    }
    return counts;
  }, [orders]);

  // Filtered list by tab + search query
  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (activeTab !== 'all' && order.status !== activeTab) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        order.orderNumber,
        order.firstName,
        order.lastName || '',
        order.phone,
        order.email || '',
        order.city,
        order.address,
        order.address2 || '',
        order.postalCode || '',
        order.notes || '',
        order.discountCode || '',
        ...order.items.map((i) => `${i.name} ${i.variantLabel}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [orders, activeTab, searchQuery]);

  // KPI metrics
  const metrics = useMemo(() => {
    const totalUnits = orders.reduce((acc, o) => acc + getTotalUnits(o), 0);
    const pendingOrders = orders.filter((o) => o.status === 'pending');
    const pendingValue = pendingOrders.reduce((acc, o) => acc + o.total, 0);
    const activeDispatch = orders.filter(
      (o) => o.status === 'confirmed' || o.status === 'dispatched'
    ).length;
    const validOrders = orders.filter(
      (o) => o.status !== 'cancelled' && o.status !== 'returned'
    );
    const grossRevenue = validOrders.reduce((acc, o) => acc + o.total, 0);

    return {
      totalOrders: orders.length,
      totalUnits,
      pendingCount: pendingOrders.length,
      pendingValue,
      activeDispatch,
      grossRevenue,
      validCount: validOrders.length,
    };
  }, [orders]);

  const handleExportCsv = () => {
    const headers = [
      'Order Number',
      'Status',
      'Placed At (PKT)',
      'First Name',
      'Last Name',
      'Phone',
      'Email',
      'Address',
      'Apartment/Landmark',
      'City',
      'Postal Code',
      'Notes',
      'Items Ordered',
      'Total Units',
      'Subtotal (PKR)',
      'Discount (PKR)',
      'Discount Code',
      'Shipping (PKR)',
      'Total COD (PKR)',
    ];

    const escapeCsv = (val: string | number) => {
      const str = String(val ?? '');
      return `"${str.replace(/"/g, '""')}"`;
    };

    const rows = filteredOrders.map((o) => {
      const itemsSummary = o.items
        .map((i) => `${i.name} (${i.variantLabel}) x${i.qty} @ ${i.unitPrice}`)
        .join(' | ');
      return [
        o.orderNumber,
        o.status,
        formatOrderDateTimePKT(o.createdAt),
        o.firstName,
        o.lastName || '',
        o.phone,
        o.email || '',
        o.address,
        o.address2 || '',
        o.city,
        o.postalCode || '',
        o.notes || '',
        itemsSummary,
        getTotalUnits(o),
        o.subtotal,
        o.discount,
        o.discountCode || '',
        o.shipping,
        o.total,
      ]
        .map(escapeCsv)
        .join(',');
    });

    const csv = [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutrastation-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Page Title Bar + Section Switcher (Shopify Style) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-[22px] font-bold tracking-tight text-zinc-950">
            {portalSection === 'orders'
              ? 'Orders'
              : portalSection === 'abandoned'
              ? 'Abandoned Checkouts'
              : 'Form Submissions'}
          </h1>
          <Badge variant="secondary">
            {portalSection === 'orders'
              ? `${orders.length} total`
              : portalSection === 'abandoned'
              ? `${abandonedCheckouts.length} active`
              : `${submissions.length} total`}
          </Badge>
          <Badge
            variant={realtimeStatus === 'live' ? 'success' : 'outline'}
            className="gap-1.5"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                realtimeStatus === 'live'
                  ? 'bg-emerald-500 animate-pulse'
                  : 'bg-zinc-400'
              }`}
            />
            {realtimeStatus === 'live'
              ? 'Live Sync'
              : realtimeStatus === 'connecting'
              ? 'Connecting...'
              : 'Auto Sync'}
          </Badge>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => setPortalSection('orders')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                portalSection === 'orders'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Orders</span>
              <span
                className={`text-[11px] tabular-nums ${
                  portalSection === 'orders' ? 'text-zinc-300' : 'text-zinc-400'
                }`}
              >
                {orders.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPortalSection('abandoned')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                portalSection === 'abandoned'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Abandoned Checkouts</span>
              <span
                className={`text-[11px] tabular-nums ${
                  portalSection === 'abandoned'
                    ? 'text-zinc-300'
                    : 'text-zinc-400'
                }`}
              >
                {abandonedCheckouts.length}
              </span>
              {uncontactedAbandonedCount > 0 && (
                <span className="ml-0.5 rounded-full bg-amber-500 px-1.5 py-0.2 text-[10px] font-semibold text-white">
                  {uncontactedAbandonedCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setPortalSection('submissions')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                portalSection === 'submissions'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Form Submissions</span>
              <span
                className={`text-[11px] tabular-nums ${
                  portalSection === 'submissions'
                    ? 'text-zinc-300'
                    : 'text-zinc-400'
                }`}
              >
                {submissions.length}
              </span>
              {newSubmissionsCount > 0 && (
                <span className="ml-0.5 rounded-full bg-amber-500 px-1.5 py-0.2 text-[10px] font-semibold text-white">
                  {newSubmissionsCount} new
                </span>
              )}
            </button>
          </div>

          {portalSection === 'orders' && (
            <Button
              variant="outline"
              size="default"
              onClick={handleExportCsv}
              disabled={filteredOrders.length === 0}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </Button>
          )}
          <Button variant="outline" size="default" onClick={handleRefresh}>
            <RefreshCw
              className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
            />
            <span>Refresh</span>
          </Button>
        </div>
      </div>

      {/* Database Connection Warning (Shown ONLY if Vercel / hosting env vars are missing) */}
      {!dbConnected && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-900 shadow-2xs">
          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Database not connected on this deployment:</strong> Orders are currently saved only in temporary server memory and will disappear when the server restarts or scales. Add{' '}
            <code className="px-1 py-0.5 rounded bg-red-100 font-mono text-[11.5px]">
              NEXT_PUBLIC_SUPABASE_URL
            </code>
            ,{' '}
            <code className="px-1 py-0.5 rounded bg-red-100 font-mono text-[11.5px]">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>
            , and{' '}
            <code className="px-1 py-0.5 rounded bg-red-100 font-mono text-[11.5px]">
              SUPABASE_SERVICE_ROLE_KEY
            </code>{' '}
            in Vercel → Settings → Environment Variables and redeploy so orders are permanently saved.
          </div>
        </div>
      )}

      {/* Live New Order Notification Banner */}
      {latestAlertOrder && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13px] text-emerald-950 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <BellRing className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>New order received:</strong> #{latestAlertOrder.orderNumber}{' '}
              from {latestAlertOrder.firstName}{' '}
              {latestAlertOrder.lastName || ''} ({latestAlertOrder.city}) ·{' '}
              <strong>{formatPKR(latestAlertOrder.total)}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setSelectedOrder(latestAlertOrder);
                setLatestAlertOrder(null);
              }}
            >
              View Order
            </Button>
            <button
              type="button"
              onClick={() => setLatestAlertOrder(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-emerald-700 hover:bg-emerald-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Live New Form Submission Notification Banner */}
      {latestAlertSubmission && portalSection !== 'submissions' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-[13px] text-sky-950 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-sky-600 shrink-0" />
            <span>
              <strong>New form submission:</strong>{' '}
              {latestAlertSubmission.formType} from{' '}
              {latestAlertSubmission.email ||
                latestAlertSubmission.name ||
                latestAlertSubmission.phone ||
                'visitor'}
            </span>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setPortalSection('submissions');
                setLatestAlertSubmission(null);
              }}
            >
              Open Submissions
            </Button>
            <button
              type="button"
              onClick={() => setLatestAlertSubmission(null)}
              aria-label="Dismiss form notification"
              className="p-1 rounded-md text-sky-700 hover:bg-sky-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {portalSection === 'abandoned' ? (
        <AbandonedCheckoutsTabPanel
          records={abandonedCheckouts}
          onRecordUpdated={handleAbandonedUpdated}
          onRecordDeleted={handleAbandonedDeleted}
        />
      ) : portalSection === 'submissions' ? (
        <SubmissionsTabPanel
          submissions={submissions}
          onSubmissionUpdated={handleSubmissionUpdated}
        />
      ) : (
        <>
      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-zinc-950 tabular-nums">
              {metrics.totalOrders}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              {metrics.totalUnits} total units ordered
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Pending Confirmation
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-amber-700 tabular-nums">
              {metrics.pendingCount}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              {formatPKR(metrics.pendingValue)} COD awaiting call
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Confirmed & Dispatched
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-sky-700 tabular-nums">
              {metrics.activeDispatch}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              In active fulfillment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Net Order Value
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-[var(--ns-green)] tabular-nums">
              {formatPKR(metrics.grossRevenue)}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              Across {metrics.validCount} active order
              {metrics.validCount === 1 ? '' : 's'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Orders Table Card */}
      <Card className="overflow-hidden">
        {/* Toolbar: Status Tabs + Search Input */}
        <div className="p-3.5 sm:p-4 border-b border-zinc-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">
                All
                <span className="text-[11px] text-zinc-400 font-normal">
                  {statusCounts.all}
                </span>
              </TabsTrigger>
              {ORDER_STATUS_LIST.map((s) => (
                <TabsTrigger key={s} value={s}>
                  {ORDER_STATUS_CONFIG[s].label}
                  {statusCounts[s] > 0 && (
                    <span className="text-[11px] text-zinc-400 font-normal">
                      {statusCounts[s]}
                    </span>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative w-full lg:w-[320px]">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search #, customer, phone, city, product..."
              className="pl-8"
            />
          </div>
        </div>

        {/* Table Content */}
        {filteredOrders.length === 0 ? (
          <div className="py-16 px-4 text-center flex flex-col items-center gap-2">
            <div className="w-11 h-11 rounded-full bg-zinc-100 text-zinc-400 flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-semibold text-zinc-800">
              {orders.length === 0
                ? 'No orders placed yet'
                : 'No orders match your filter'}
            </p>
            <p className="text-[12.5px] text-zinc-500 max-w-[380px]">
              {orders.length === 0
                ? 'When customers complete Cash on Delivery checkout on nutrastation.co, every order detail and item quantity will appear here.'
                : 'Try switching the status tab or clearing your search query.'}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Order</TableHead>
                <TableHead>Placed (PKT)</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Items & Qty</TableHead>
                <TableHead className="text-right">Total (COD)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const statusMeta =
                  ORDER_STATUS_CONFIG[order.status] || ORDER_STATUS_CONFIG.pending;
                const totalUnits = getTotalUnits(order);
                const fullName = [order.firstName, order.lastName]
                  .filter(Boolean)
                  .join(' ');
                const firstItem = order.items[0];
                const extraItemsCount = order.items.length - 1;

                return (
                  <TableRow
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="cursor-pointer"
                  >
                    <TableCell className="font-bold text-zinc-950 whitespace-nowrap">
                      #{order.orderNumber}
                    </TableCell>

                    <TableCell className="text-[12.5px] text-zinc-500 whitespace-nowrap">
                      {formatOrderShortDatePKT(order.createdAt)}
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold text-zinc-900">
                          {fullName}
                        </span>
                        <span className="text-[12px] font-mono text-zinc-500">
                          {order.phone}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col max-w-[200px]">
                        <span className="font-medium text-zinc-800">
                          {order.city}
                        </span>
                        <span className="text-[11.5px] text-zinc-500 truncate">
                          {order.address}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge variant={statusMeta.badgeVariant}>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`}
                        />
                        {statusMeta.label}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-[12.5px] font-medium text-zinc-900">
                          {firstItem
                            ? `${firstItem.name} × ${firstItem.qty}`
                            : '—'}
                          {extraItemsCount > 0 && (
                            <span className="text-zinc-500 font-normal">
                              {' '}
                              +{extraItemsCount} more
                            </span>
                          )}
                        </span>
                        <span className="text-[11.5px] text-zinc-500">
                          {totalUnits} unit{totalUnits === 1 ? '' : 's'} total
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-right font-bold text-zinc-950 tabular-nums whitespace-nowrap">
                      {formatPKR(order.total)}
                    </TableCell>

                    <TableCell
                      className="text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 text-[var(--ns-whatsapp)] hover:text-[var(--ns-whatsapp)]"
                          asChild
                        >
                          <a
                            href={buildCustomerWhatsAppUrl(order)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Message customer on WhatsApp"
                            aria-label={`Message ${order.firstName} on WhatsApp`}
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </Card>
        </>
      )}

      {/* Shopify-Style Instant Order Inspector Dialog */}
      <Dialog
        open={Boolean(selectedOrder)}
        onOpenChange={(open) => {
          if (!open) setSelectedOrder(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Order #{selectedOrder?.orderNumber} — Customer & Fulfillment Details
            </DialogTitle>
            <DialogDescription>
              Complete checkout information entered by customer and ordered product quantities.
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="p-4 sm:p-5">
              <OrderDetailContent
                order={selectedOrder}
                onStatusUpdated={handleStatusUpdated}
                showFullPageLink={true}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
