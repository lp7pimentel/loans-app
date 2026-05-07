'use client';

import { useMemo, useState } from 'react';
import { useT } from '@/lib/i18n';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { clients } from '@/lib/mock-data';
import { initials as toInitials } from '@/lib/utils';
import { Search, Plus, Eye, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminClientsPage() {
  const { t } = useT();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(needle) ||
        c.email.toLowerCase().includes(needle) ||
        c.coach.toLowerCase().includes(needle)
    );
  }, [q]);

  const statusLabel: Record<string, string> = {
    active: t.admin.clients.active,
    paused: t.admin.clients.paused,
    cancelled: t.admin.clients.cancelled
  };

  const statusStyles: Record<string, string> = {
    active: 'bg-loan/15 text-loan-bright border border-loan/30',
    paused: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
    cancelled: 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
  };

  function handleDelete(name: string) {
    if (typeof window !== 'undefined' && window.confirm(`${t.admin.clients.confirmDelete}\n\n${name}`)) {
      // Stub: real delete would call API
      window.alert('Stub — real delete will be wired to Supabase.');
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">{t.admin.clients.title}</h1>
          <p className="text-sm text-ink-dim mt-1">{t.admin.clients.sub}</p>
        </div>
        <Button>
          <Plus size={16} />
          {t.admin.clients.add}
        </Button>
      </header>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.admin.clients.search}
          className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface border border-line/60 text-sm placeholder:text-ink-faint focus:outline-none focus:border-loan/50 focus:ring-2 focus:ring-loan/20 transition"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-line/60 bg-surface/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-ink-faint border-b border-line/40">
                <th className="px-4 py-3 font-medium">{t.admin.clients.name}</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">{t.admin.clients.email}</th>
                <th className="px-4 py-3 font-medium hidden lg:table-cell">{t.admin.clients.coach}</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">{t.admin.clients.plan}</th>
                <th className="px-4 py-3 font-medium">{t.admin.clients.status}</th>
                <th className="px-4 py-3 font-medium hidden lg:table-cell">{t.admin.clients.joined}</th>
                <th className="px-4 py-3 font-medium text-right">{t.admin.clients.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-line/30 last:border-0 hover:bg-surface/60 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar initials={toInitials(c.name)} size={32} />
                      <span className="font-medium text-ink">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-dim hidden md:table-cell">{c.email}</td>
                  <td className="px-4 py-3 text-ink-dim hidden lg:table-cell">{c.coach}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-xs uppercase tracking-wider text-loan-bright font-medium">Pro</span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium',
                        statusStyles[c.status]
                      )}
                    >
                      {statusLabel[c.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-ink-dim hidden lg:table-cell">{c.joined}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <button
                        title={t.admin.clients.view}
                        className="p-1.5 rounded-lg hover:bg-line/40 transition text-ink-dim hover:text-ink"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        title={t.admin.clients.edit}
                        className="p-1.5 rounded-lg hover:bg-line/40 transition text-ink-dim hover:text-ink"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(c.name)}
                        title={t.admin.clients.delete}
                        className="p-1.5 rounded-lg hover:bg-rose-500/15 transition text-ink-dim hover:text-rose-300"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-ink-faint">
                    No clients match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
