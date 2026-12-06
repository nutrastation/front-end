'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff, AlertCircle, ShieldCheck, Clock } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface AdminLoginFormProps {
  nextPath?: string;
  reason?: string;
}

export function AdminLoginForm({ nextPath, reason }: AdminLoginFormProps) {
  const router = useRouter();
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const getSafeRedirectPath = () => {
    if (
      nextPath &&
      nextPath.startsWith('/adminportal') &&
      !nextPath.startsWith('//') &&
      nextPath !== '/adminportal/login'
    ) {
      return nextPath;
    }
    return '/adminportal';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/adminportal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Invalid credentials.');
        setSubmitting(false);
        return;
      }

      router.push(getSafeRedirectPath());
      router.refresh();
    } catch {
      setError('Connection error. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-[410px] border-zinc-200/90 shadow-md">
      <CardHeader className="space-y-2 pb-4 border-b border-zinc-100">
        <div className="w-10 h-10 rounded-xl bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] text-[var(--ns-green)] flex items-center justify-center">
          <Lock className="w-5 h-5" />
        </div>
        <CardTitle className="text-[19px] font-bold text-zinc-950">
          Sign in to Orders Portal
        </CardTitle>
        <CardDescription>
          Enter your administrator credentials to manage NutraStation orders.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {reason === 'timeout' && !error && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-[12.5px] text-amber-800">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <span>You were signed out automatically after 10 minutes of inactivity.</span>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-[12.5px] text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="adminId"
              className="text-[12.5px] font-semibold text-zinc-800"
            >
              Admin ID
            </label>
            <Input
              id="adminId"
              name="adminId"
              type="text"
              autoComplete="username"
              required
              placeholder="Enter Admin ID"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              className="h-10 text-[13.5px]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-[12.5px] font-semibold text-zinc-800"
            >
              Password
            </label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 pr-10 text-[13.5px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 p-1 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="default"
            size="lg"
            disabled={submitting}
            className="w-full h-10 mt-1 text-[13.5px] font-semibold"
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </Button>

          <div className="flex items-center justify-center gap-1.5 pt-2 text-[11.5px] text-zinc-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--ns-green)]" />
            <span>Protected by encrypted HttpOnly session</span>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
