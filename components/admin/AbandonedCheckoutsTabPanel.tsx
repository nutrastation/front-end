'use client';

import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  MessageCircle,
  Search,
  ShoppingCart,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import {
  StoredAbandonedCheckout,
  buildAbandonedWhatsAppUrl,
  formatAbandonedItemsSummary,
  getAbandonedMissingFields,
  isAbandonedFormComplete,
} from '@/lib/abandoned-checkout';
import { formatPKR } from '@/lib/format';
import { formatOrderDateTimePKT, formatOrderShortDatePKT } from './order-helpers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface AbandonedCheckoutsTabPanelProps {
  records: StoredAbandonedCheckout[];
  onRecordUpdated: (updated: StoredAbandonedCheckout) => void;
  onRecordDeleted: (id: string) => void;
}

type AbandonedFilterTab =
  | 'all'
  | 'uncontacted'
  | 'complete'
  | 'incomplete'
  | 'contacted';

export function AbandonedCheckoutsTabPanel({
  records,
  onRecordUpdated,
  onRecordDeleted,
}: AbandonedCheckoutsTabPanelProps) {
  const [filterTab, setFilterTab] = useState<AbandonedFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] =
    useState<StoredAbandonedCheckout | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string>('');

  const metrics = useMemo(() => {
    const completeCount = records.filter((r) => isAbandonedFormComplete(r)).length;
    const uncontactedCount = records.filter((r) => !r.contacted).length;
    const totalCodValue = records.reduce(
      (sum, r) => sum + (Number(r.totalCod) || 0),
      0
    );
    return {
      total: records.length,
      completeCount,
      incompleteCount: records.length - completeCount,
      uncontactedCount,
      contactedCount: records.length - uncontactedCount,
      totalCodValue,
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const complete = isAbandonedFormComplete(rec);
      if (filterTab === 'uncontacted' && rec.contacted) return false;
      if (filterTab === 'contacted' && !rec.contacted) return false;
      if (filterTab === 'complete' && !complete) return false;
      if (filterTab === 'incomplete' && complete) return false;

      if (!q) return true;

      const haystack = [
        rec.phone,
        rec.name,
        rec.email || '',
        rec.address,
        rec.city,
        rec.checkoutSessionId,
        ...rec.items.map((i) => `${i.name} ${i.variantLabel}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [records, filterTab, searchQuery]);

  const handleToggleContacted = async (record: StoredAbandonedCheckout) => {
    setBusyId(record.id);
    setActionError('');
    try {
      const res = await fetch('/api/adminportal/abandoned-checkouts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: record.id, contacted: !record.contacted }),
      });

      if (res.status === 401) {
        window.location.assign('/adminportal/login?reason=timeout');
        return;
      }

      const data = await res.json();
      if (!res.ok || !data.success || !data.abandonedCheckout) {
        setActionError(data.error || 'Could not update contacted status.');
        return;
      }

      const updated = data.abandonedCheckout as StoredAbandonedCheckout;
      onRecordUpdated(updated);
      setSelectedRecord((prev) => (prev && prev.id === updated.id ? updated : prev));
    } catch {
      setActionError('Network error while updating contacted status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (record: StoredAbandonedCheckout) => {
    if (
      !window.confirm(
        `Delete abandoned checkout for ${record.phone || record.name || 'this customer'}?`
      )
    ) {
      return;
    }

    setBusyId(record.id);
    setActionError('');
    try {
      const res = await fetch(
        `/api/adminportal/abandoned-checkouts?id=${encodeURIComponent(record.id)}`,
        { method: 'DELETE' }
      );

      if (res.status === 401) {
        window.location.assign('/adminportal/login?reason=timeout');
        return;
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        setActionError(data.error || 'Could not delete abandoned checkout.');
        return;
      }

      onRecordDeleted(record.id);
      setSelectedRecord((prev) => (prev && prev.id === record.id ? null : prev));
    } catch {
      setActionError('Network error while deleting abandoned checkout.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Active Abandoned
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[24px] font-bold tracking-tight text-zinc-950 tabular-nums">
              {metrics.total}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              Unconverted checkout sessions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Form Complete (Not Placed)
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[24px] font-bold tracking-tight text-emerald-700 tabular-nums">
              {metrics.completeCount}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              {metrics.incompleteCount} missing required fields
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Awaiting Follow-up
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[24px] font-bold tracking-tight text-amber-600 tabular-nums">
              {metrics.uncontactedCount}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              {metrics.contactedCount} marked contacted
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500">
              Pending COD Value
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[24px] font-bold tracking-tight text-zinc-950 tabular-nums">
              {formatPKR(metrics.totalCodValue)}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              Server-verified cart totals
            </p>
          </CardContent>
        </Card>
      </div>

      {actionError && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      <Card>
        <div className="p-4 border-b border-zinc-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <Tabs
            value={filterTab}
            onValueChange={(val) => setFilterTab(val as AbandonedFilterTab)}
          >
            <TabsList>
              <TabsTrigger value="all">
                All
                <span className="ml-1.5 text-[11px] text-zinc-400 tabular-nums">
                  {metrics.total}
                </span>
              </TabsTrigger>
              <TabsTrigger value="uncontacted">
                Uncontacted
                <span className="ml-1.5 text-[11px] text-amber-600 tabular-nums">
                  {metrics.uncontactedCount}
                </span>
              </TabsTrigger>
              <TabsTrigger value="complete">
                Form Complete
                <span className="ml-1.5 text-[11px] text-emerald-600 tabular-nums">
                  {metrics.completeCount}
                </span>
              </TabsTrigger>
              <TabsTrigger value="incomplete">
                Missing Fields
                <span className="ml-1.5 text-[11px] text-zinc-400 tabular-nums">
                  {metrics.incompleteCount}
                </span>
              </TabsTrigger>
              <TabsTrigger value="contacted">
                Contacted
                <span className="ml-1.5 text-[11px] text-zinc-400 tabular-nums">
                  {metrics.contactedCount}
                </span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full lg:w-[300px]">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="search"
              placeholder="Search phone, name, city, item..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="py-16 px-4 text-center flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-semibold text-zinc-900">
              No abandoned checkouts found
            </p>
            <p className="text-[13px] text-zinc-500 max-w-[380px]">
              {searchQuery || filterTab !== 'all'
                ? 'Try clearing your search or switching filters.'
                : 'When visitors enter a mobile number on /checkout without placing an order, they will appear here automatically.'}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer &amp; Location</TableHead>
                <TableHead>Form Completeness</TableHead>
                <TableHead>Items &amp; COD Breakdown</TableHead>
                <TableHead>Timestamps (PKT)</TableHead>
                <TableHead>Follow-up</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((rec) => {
                const missingFields = getAbandonedMissingFields(rec);
                const formComplete = missingFields.length === 0;
                const isBusy = busyId === rec.id;

                return (
                  <TableRow key={rec.id} className={rec.contacted ? 'bg-zinc-50/60' : ''}>
                    <TableCell className="align-top">
                      <div className="flex flex-col gap-0.5 max-w-[230px]">
                        <span className="font-mono text-[13px] font-semibold text-zinc-950">
                          {rec.phone || '—'}
                        </span>
                        <span className="text-[13px] font-medium text-zinc-800">
                          {rec.name || <span className="text-zinc-400 italic">No name entered</span>}
                        </span>
                        {rec.email && (
                          <span className="text-[11.5px] text-zinc-500 truncate">
                            {rec.email}
                          </span>
                        )}
                        <span className="text-[11.5px] text-zinc-500">
                          {[rec.address, rec.city].filter(Boolean).join(', ') || (
                            <span className="text-zinc-400 italic">No address / city</span>
                          )}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="align-top">
                      {formComplete ? (
                        <Badge variant="success" className="whitespace-nowrap">
                          Form complete — order not placed
                        </Badge>
                      ) : (
                        <div className="flex flex-wrap gap-1 max-w-[220px]">
                          {missingFields.map((field) => (
                            <Badge
                              key={field}
                              variant="warning"
                              className="text-[11px] font-medium whitespace-nowrap"
                            >
                              {field}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="align-top">
                      <div className="flex flex-col gap-1 max-w-[260px]">
                        <span className="text-[12.5px] font-medium text-zinc-900">
                          {formatAbandonedItemsSummary(rec.items)}
                        </span>
                        <div className="text-[11.5px] text-zinc-500 flex flex-wrap gap-x-2 gap-y-0.5 tabular-nums">
                          <span>Items: {formatPKR(rec.productAmount)}</span>
                          <span>
                            Delivery:{' '}
                            {rec.delivery === 0 ? 'FREE' : formatPKR(rec.delivery)}
                          </span>
                          <span className="font-bold text-zinc-900">
                            COD: {formatPKR(rec.totalCod)}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="align-top whitespace-nowrap">
                      <div className="flex flex-col gap-0.5 text-[11.5px] text-zinc-600 tabular-nums">
                        <span title={formatOrderDateTimePKT(rec.firstSeenAt)}>
                          First: {formatOrderShortDatePKT(rec.firstSeenAt)}
                        </span>
                        <span className="text-zinc-500">
                          Updated: {formatOrderDateTimePKT(rec.lastUpdatedAt)}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="align-top whitespace-nowrap">
                      <div className="flex flex-col items-start gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleContacted(rec)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                            rec.contacted
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                          }`}
                        >
                          {rec.contacted ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Contacted</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5 text-zinc-400" />
                              <span>Mark Contacted</span>
                            </>
                          )}
                        </button>
                        {rec.contacted && rec.contactedAt && (
                          <span className="text-[10.5px] text-zinc-400 tabular-nums">
                            {formatOrderShortDatePKT(rec.contactedAt)}
                          </span>
                        )}
                      </div>
                    </TableCell>

                    <TableCell className="align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {rec.contacted ? (
                          <Button
                            variant="outline"
                            size="sm"
                            disabled
                            title="Already marked contacted so customer is not messaged twice"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Contacted</span>
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            size="sm"
                            className="bg-[#16a34a] hover:bg-[#15803d] text-white"
                            asChild
                          >
                            <a
                              href={buildAbandonedWhatsAppUrl(rec)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open WhatsApp with pre-filled recovery message"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>Msg Customer</span>
                            </a>
                          </Button>
                        )}

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setSelectedRecord(rec)}
                          title="Inspect abandoned checkout details"
                          aria-label="Inspect abandoned checkout details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                          disabled={isBusy}
                          onClick={() => handleDelete(rec)}
                          title="Delete record"
                          aria-label="Delete abandoned checkout record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* Detail Inspector Dialog */}
      <Dialog
        open={Boolean(selectedRecord)}
        onOpenChange={(open) => {
          if (!open) setSelectedRecord(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Abandoned Checkout — {selectedRecord?.phone}
            </DialogTitle>
            <DialogDescription>
              Saved session {selectedRecord?.checkoutSessionId} · Last updated{' '}
              {selectedRecord
                ? formatOrderDateTimePKT(selectedRecord.lastUpdatedAt)
                : ''}
            </DialogDescription>
          </DialogHeader>

          {selectedRecord && (
            <div className="p-4 sm:p-5 flex flex-col gap-4 text-[13px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Phone
                  </span>
                  <p className="font-mono font-semibold text-zinc-950">
                    {selectedRecord.phone}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Name
                  </span>
                  <p className="font-medium text-zinc-900">
                    {selectedRecord.name || 'Missing'}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Email
                  </span>
                  <p className="text-zinc-700">{selectedRecord.email || '—'}</p>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    City
                  </span>
                  <p className="text-zinc-900">{selectedRecord.city || 'Missing'}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Address
                  </span>
                  <p className="text-zinc-900">
                    {selectedRecord.address || 'Missing'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 p-3.5">
                <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block mb-2">
                  Cart Items &amp; Server Totals
                </span>
                <div className="flex flex-col gap-1.5">
                  {selectedRecord.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${item.variantId}-${idx}`}
                      className="flex items-center justify-between text-zinc-800"
                    >
                      <span>
                        {item.name} ({item.variantLabel}) x{item.qty}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatPKR(item.unitPrice * item.qty)}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-zinc-200 mt-1.5 pt-2 flex flex-col gap-1 tabular-nums text-zinc-600">
                    <div className="flex justify-between">
                      <span>Product Amount</span>
                      <span>{formatPKR(selectedRecord.productAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery</span>
                      <span>
                        {selectedRecord.delivery === 0
                          ? 'FREE'
                          : formatPKR(selectedRecord.delivery)}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-zinc-950 text-[14px]">
                      <span>Total COD</span>
                      <span>{formatPKR(selectedRecord.totalCod)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  disabled={busyId === selectedRecord.id}
                  onClick={() => handleToggleContacted(selectedRecord)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold cursor-pointer ${
                    selectedRecord.contacted
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {selectedRecord.contacted
                      ? 'Contacted (click to unmark)'
                      : 'Mark as Contacted'}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {!selectedRecord.contacted && (
                    <Button
                      variant="primary"
                      size="sm"
                      className="bg-[#16a34a] hover:bg-[#15803d] text-white"
                      asChild
                    >
                      <a
                        href={buildAbandonedWhatsAppUrl(selectedRecord)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Msg Customer</span>
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
