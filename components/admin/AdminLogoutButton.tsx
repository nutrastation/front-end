'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/adminportal/logout', { method: 'POST' });
    } finally {
      router.push('/adminportal/login');
      router.refresh();
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleLogout}
      disabled={loading}
      className="text-zinc-300 hover:text-white hover:bg-white/10 whitespace-nowrap shrink-0"
    >
      <LogOut className="w-3.5 h-3.5" />
      <span>{loading ? 'Signing out...' : 'Sign out'}</span>
    </Button>
  );
}
