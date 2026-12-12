'use client';

import { useMemo, useState } from 'react';
import {
  Search,
  Eye,
  Inbox,
  Mail,
  ShoppingCart,
  FileText,
  Download,
  CheckCircle2,
  Archive,
  Clock,
} from 'lucide-react';
import type {
  StoredFormSubmission,
  SubmissionStatus,
} from '@/lib/submissions-store';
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
import {
  formatOrderShortDatePKT,
  formatOrderDateTimePKT,
} from './order-helpers';

const SUBMISSION_STATUS_CONFIG: Record<
  SubmissionStatus,
  {
    label: string;
    variant: 'warning' | 'success' | 'secondary';
    dotClass: string;
  }
> = {
  new: {
    label: 'New',
    variant: 'warning',
    dotClass: 'bg-amber-500',
  },
  reviewed: {
    label: 'Reviewed',
    variant: 'success',
    dotClass: 'bg-emerald-500',
  },
  archived: {
    label: 'Archived',
    variant: 'secondary',
    dotClass: 'bg-zinc-400',
  },
};

function getFormTypeMeta(formType: string): {
  label: string;
  variant: 'info' | 'purple' | 'success' | 'secondary';
} {
  const normalized = formType.toLowerCase();
  if (normalized === 'newsletter') {
    return { label: 'Newsletter', variant: 'info' };
  }
  if (normalized === 'checkout') {
    return { label: 'Checkout Order', variant: 'purple' };
  }
  if (normalized === 'review') {
    return { label: 'Product Review', variant: 'success' };
  }
  return {
    label: formType.replace(/[_-]+/g, ' '),
    variant: 'secondary',
  };
}

function formatPayloadKey(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatPayloadValue(key: string, value: unknown): string {
  if (value === null || value === undefined || value === '') return '—';
  if (key === 'total' && typeof value === 'number') {
    return formatPKR(value);
  }
  if (Array.isArray(value)) {
    return value
      .map((entry) => {
        if (entry && typeof entry === 'object') {
          const item = entry as Record<string, unknown>;
          if (item.name) {
            return `${item.name}${item.variantLabel ? ` (${item.variantLabel})` : ''} x${item.qty ?? 1}`;
          }
          return JSON.stringify(item);
        }
        return String(entry);
      })
      .join(', ');
  }
  if (typeof value === 'object') {
    return JSON.stringify(value);
  }
  return String(value);
}

interface SubmissionsTabPanelProps {
  submissions: StoredFormSubmission[];
  onSubmissionUpdated: (updated: StoredFormSubmission) => void;
}

export function SubmissionsTabPanel({
  submissions,
  onSubmissionUpdated,
}: SubmissionsTabPanelProps) {
  const [formTypeFilter, setFormTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubmission, setSelectedSubmission] =
    useState<StoredFormSubmission | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const formTypeOptions = useMemo(() => {
    const known = new Set<string>(['newsletter', 'checkout', 'review']);
    for (const s of submissions) {
      if (s.formType) known.add(s.formType);
    }
    return Array.from(known);
  }, [submissions]);

  const formTypeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: submissions.length };
    for (const t of formTypeOptions) counts[t] = 0;
    for (const s of submissions) {
      counts[s.formType] = (counts[s.formType] || 0) + 1;
    }
    return counts;
  }, [submissions, formTypeOptions]);

  const metrics = useMemo(() => {
    const newCount = submissions.filter((s) => s.status === 'new').length;
    const newsletterCount = submissions.filter(
      (s) => s.formType === 'newsletter'
    ).length;
    const checkoutCount = submissions.filter(
      (s) => s.formType === 'checkout'
    ).length;
    return {
      total: submissions.length,
      newCount,
      newsletterCount,
      checkoutCount,
    };
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((item) => {
      if (formTypeFilter !== 'all' && item.formType !== formTypeFilter) {
        return false;
      }
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        item.formType,
        item.sourcePath || '',
        item.name || '',
        item.email || '',
        item.phone || '',
        item.subject || '',
        item.message || '',
        JSON.stringify(item.payload || {}),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [submissions, formTypeFilter, statusFilter, searchQuery]);

  const handleStatusChange = async (
    submission: StoredFormSubmission,
    nextStatus: SubmissionStatus
  ) => {
    setUpdatingId(submission.id);
    try {
      const res = await fetch('/api/adminportal/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: submission.id, status: nextStatus }),
      });

      if (res.status === 401) {
        window.location.assign('/adminportal/login?reason=timeout');
        return;
      }

      const data = await res.json();
      if (res.ok && data.success && data.submission) {
        onSubmissionUpdated(data.submission as StoredFormSubmission);
        setSelectedSubmission((prev) =>
          prev && prev.id === submission.id
            ? (data.submission as StoredFormSubmission)
            : prev
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Form Type',
      'Status',
      'Submitted At (PKT)',
      'Page Path',
      'Name',
      'Email',
      'Phone',
      'Subject',
      'Message / Notes',
      'All Submitted Fields (JSON)',
    ];

    const escapeCsv = (val: unknown) => {
      const str = String(val ?? '');
      return `"${str.replace(/"/g, '""')}"`;
    };

    const rows = filteredSubmissions.map((s) =>
      [
        s.id,
        s.formType,
        s.status,
        formatOrderDateTimePKT(s.createdAt),
        s.sourcePath || '',
        s.name || '',
        s.email || '',
        s.phone || '',
        s.subject || '',
        s.message || '',
        JSON.stringify(s.payload || {}),
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csv = [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutrastation-form-submissions-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-zinc-400" />
              Total Submissions
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-zinc-950 tabular-nums">
              {metrics.total}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              Across all website forms
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              New / Unreviewed
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-amber-700 tabular-nums">
              {metrics.newCount}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              Waiting for team review
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-sky-600" />
              Newsletter Signups
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-sky-700 tabular-nums">
              {metrics.newsletterCount}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              20% off email leads collected
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4">
            <CardTitle className="text-[12px] font-medium text-zinc-500 flex items-center gap-1.5">
              <ShoppingCart className="w-3.5 h-3.5 text-violet-600" />
              Checkout Form Fills
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className="text-[22px] font-bold text-violet-700 tabular-nums">
              {metrics.checkoutCount}
            </p>
            <p className="text-[11.5px] text-zinc-500 mt-0.5">
              Full customer & shipping entries
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Submissions Table Card */}
      <Card className="overflow-hidden">
        <div className="p-3.5 sm:p-4 border-b border-zinc-200/80 flex flex-col xl:flex-row xl:items-center justify-between gap-3 bg-white">
          <Tabs value={formTypeFilter} onValueChange={setFormTypeFilter}>
            <TabsList>
              <TabsTrigger value="all">
                All Forms
                <span className="text-[11px] text-zinc-400 font-normal">
                  {formTypeCounts.all}
                </span>
              </TabsTrigger>
              {formTypeOptions.map((type) => {
                const meta = getFormTypeMeta(type);
                return (
                  <TabsTrigger key={type} value={type}>
                    {meta.label}
                    {formTypeCounts[type] > 0 && (
                      <span className="text-[11px] text-zinc-400 font-normal">
                        {formTypeCounts[type]}
                      </span>
                    )}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <select
              aria-label="Filter by review status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 rounded-lg border border-zinc-200 bg-white px-3 text-[13px] text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-950/10"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="reviewed">Reviewed</option>
              <option value="archived">Archived</option>
            </select>

            <div className="relative w-full sm:w-[270px]">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search email, name, phone, city..."
                className="pl-8"
              />
            </div>

            <Button
              variant="outline"
              size="default"
              onClick={handleExportCsv}
              disabled={filteredSubmissions.length === 0}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </Button>
          </div>
        </div>

        {filteredSubmissions.length === 0 ? (
          <div className="py-16 px-4 text-center flex flex-col items-center gap-2">
            <div className="w-11 h-11 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400 mb-1">
              <Inbox className="w-5 h-5" />
            </div>
            <p className="text-[14px] font-semibold text-zinc-900">
              No form submissions match your filter
            </p>
            <p className="text-[12.5px] text-zinc-500 max-w-sm">
              {submissions.length === 0
                ? 'Whenever visitors fill any form on nutrastation.co, every entry will sync here automatically.'
                : 'Try clearing the search query or switching form filters.'}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Form</TableHead>
                <TableHead>Submitted (PKT)</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Page</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubmissions.map((item) => {
                const typeMeta = getFormTypeMeta(item.formType);
                const statusMeta =
                  SUBMISSION_STATUS_CONFIG[item.status] ||
                  SUBMISSION_STATUS_CONFIG.new;
                const summaryLine =
                  item.subject ||
                  (item.formType === 'newsletter'
                    ? 'Newsletter & 20% off signup'
                    : 'Form entry');
                const subNote =
                  item.message ||
                  (typeof item.payload?.city === 'string'
                    ? `${item.payload.city}${
                        item.payload.total
                          ? ` · ${formatPKR(Number(item.payload.total))}`
                          : ''
                      }`
                    : undefined);

                return (
                  <TableRow
                    key={item.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedSubmission(item)}
                  >
                    <TableCell>
                      <Badge variant={typeMeta.variant}>{typeMeta.label}</Badge>
                    </TableCell>
                    <TableCell className="text-zinc-600 text-[12.5px] whitespace-nowrap">
                      {formatOrderShortDatePKT(item.createdAt)}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-zinc-950">
                          {item.name || item.email || 'Anonymous'}
                        </span>
                        <span className="text-[11.5px] text-zinc-500">
                          {[item.email, item.phone]
                            .filter((v, idx, arr) => v && arr.indexOf(v) === idx)
                            .join(' · ') || '—'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col max-w-[300px]">
                        <span className="text-zinc-900 font-medium truncate">
                          {summaryLine}
                        </span>
                        {subNote && (
                          <span className="text-[11.5px] text-zinc-500 truncate">
                            {subNote}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-[11.5px] font-mono text-zinc-600 bg-zinc-100 px-1.5 py-0.5 rounded">
                        {item.sourcePath || '/'}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusMeta.variant}>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`}
                        />
                        {statusMeta.label}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className="text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setSelectedSubmission(item)}
                        title="Inspect all submitted fields"
                        aria-label={`Inspect submission ${item.email || item.name || item.id}`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </Card>

      {/* Full Form Submission Inspector Dialog */}
      <Dialog
        open={Boolean(selectedSubmission)}
        onOpenChange={(open) => {
          if (!open) setSelectedSubmission(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 flex-wrap">
              <span>
                {selectedSubmission
                  ? getFormTypeMeta(selectedSubmission.formType).label
                  : 'Form'}{' '}
                Submission
              </span>
              {selectedSubmission && (
                <Badge
                  variant={
                    (
                      SUBMISSION_STATUS_CONFIG[selectedSubmission.status] ||
                      SUBMISSION_STATUS_CONFIG.new
                    ).variant
                  }
                >
                  {
                    (
                      SUBMISSION_STATUS_CONFIG[selectedSubmission.status] ||
                      SUBMISSION_STATUS_CONFIG.new
                    ).label
                  }
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              {selectedSubmission
                ? `Submitted on ${formatOrderDateTimePKT(
                    selectedSubmission.createdAt
                  )} from ${selectedSubmission.sourcePath || '/'}`
                : ''}
            </DialogDescription>
          </DialogHeader>

          {selectedSubmission && (
            <div className="p-4 sm:p-5 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
              {/* Review Status Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200">
                <span className="text-[12px] font-medium text-zinc-500">
                  Review Status
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant={
                      selectedSubmission.status === 'new' ? 'primary' : 'outline'
                    }
                    size="sm"
                    disabled={updatingId === selectedSubmission.id}
                    onClick={() => handleStatusChange(selectedSubmission, 'new')}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    New
                  </Button>
                  <Button
                    variant={
                      selectedSubmission.status === 'reviewed'
                        ? 'primary'
                        : 'outline'
                    }
                    size="sm"
                    disabled={updatingId === selectedSubmission.id}
                    onClick={() =>
                      handleStatusChange(selectedSubmission, 'reviewed')
                    }
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Reviewed
                  </Button>
                  <Button
                    variant={
                      selectedSubmission.status === 'archived'
                        ? 'primary'
                        : 'outline'
                    }
                    size="sm"
                    disabled={updatingId === selectedSubmission.id}
                    onClick={() =>
                      handleStatusChange(selectedSubmission, 'archived')
                    }
                  >
                    <Archive className="w-3.5 h-3.5" />
                    Archive
                  </Button>
                </div>
              </div>

              {/* Core Contact Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Name
                  </p>
                  <p className="font-medium text-zinc-900 mt-0.5">
                    {selectedSubmission.name || '—'}
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Email
                  </p>
                  <p className="font-medium text-zinc-900 mt-0.5 break-all">
                    {selectedSubmission.email || '—'}
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Phone / Mobile
                  </p>
                  <p className="font-medium text-zinc-900 mt-0.5">
                    {selectedSubmission.phone || '—'}
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Source Page
                  </p>
                  <p className="font-mono text-[12px] text-zinc-900 mt-0.5">
                    {selectedSubmission.sourcePath || '/'}
                  </p>
                </div>
              </div>

              {selectedSubmission.message && (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 text-[13px]">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Message / Notes
                  </p>
                  <p className="text-zinc-900 mt-1 whitespace-pre-wrap">
                    {selectedSubmission.message}
                  </p>
                </div>
              )}

              {/* All Submitted Fields Table */}
              <div className="rounded-lg border border-zinc-200 overflow-hidden">
                <div className="px-3.5 py-2.5 bg-zinc-50 border-b border-zinc-200 text-[12px] font-semibold text-zinc-700">
                  Submitted Form Fields
                </div>
                <div className="divide-y divide-zinc-200/80 bg-white">
                  {Object.entries(selectedSubmission.payload || {}).length ===
                  0 ? (
                    <p className="p-3.5 text-[12.5px] text-zinc-500">
                      No additional fields captured.
                    </p>
                  ) : (
                    Object.entries(selectedSubmission.payload || {}).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 text-[12.5px]"
                        >
                          <span className="font-medium text-zinc-500 sm:w-44 shrink-0">
                            {formatPayloadKey(key)}
                          </span>
                          <span className="text-zinc-900 break-words sm:text-right">
                            {formatPayloadValue(key, value)}
                          </span>
                        </div>
                      )
                    )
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
