'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';

export default function AdminNewProductPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: '',
    slug: '',
    category: 'nutracare', // Default to NutraCare so owner can add NutraCare items (§9, §13)
    subtitle: '',
    description: '',
    benefits: '',
    howToUse: '',
    ingredients: '',
    helpsWith: '',
    badge: '',
    price: '499',
    label: '50 ml',
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    // Simulate saving
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setTimeout(() => {
        router.push('/admin/products');
      }, 1500);
    }, 600);
  };

  return (
    <div className="max-w-[800px] flex flex-col gap-6">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--ns-muted)] hover:text-[var(--ns-green)] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to products</span>
      </Link>

      <div>
        <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
          Add New Product
        </h1>
        <p className="text-[15px] text-[var(--ns-muted)] mt-0.5">
          Create new items for NutraGlow, NutraHealth, or new NutraCare launches.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-[14px] bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14.5px] font-semibold">
          ✓ Product successfully added to catalogue! Redirecting...
        </div>
      )}

      <form onSubmit={handleSubmit} className="ns-card p-8 bg-white flex flex-col gap-6 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rosemary Hair Oil"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                  slug: e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)+/g, ''),
                })
              }
              className="w-full h-[48px] px-4 rounded-[12px] border border-[var(--ns-line)] text-[14.5px] outline-none focus:border-[var(--ns-green)]"
            />
          </div>

          <div>
            <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full h-[48px] px-4 rounded-[12px] border border-[var(--ns-line)] text-[14.5px] outline-none focus:border-[var(--ns-green)] cursor-pointer capitalize"
            >
              <option value="nutracare">NutraCare (Hair & Body Care)</option>
              <option value="nutraglow">NutraGlow (Facial Care & Ubtans)</option>
              <option value="nutrahealth">NutraHealth (Superfoods & Teas)</option>
              <option value="combos">Combos (Gift Boxes)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
            Subtitle / Weight
          </label>
          <input
            type="text"
            placeholder="e.g. 100% cold-pressed restorative botanical hair oil, 50 ml"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="w-full h-[48px] px-4 rounded-[12px] border border-[var(--ns-line)] text-[14.5px] outline-none focus:border-[var(--ns-green)]"
          />
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
            Full Description
          </label>
          <textarea
            rows={3}
            placeholder="Detailed description of pure botanical formulation..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-4 rounded-[12px] border border-[var(--ns-line)] text-[14.5px] outline-none focus:border-[var(--ns-green)] resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
              Variant Label
            </label>
            <input
              type="text"
              placeholder="e.g. 50 ml"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              className="w-full h-[48px] px-4 rounded-[12px] border border-[var(--ns-line)] text-[14.5px] outline-none focus:border-[var(--ns-green)]"
            />
          </div>

          <div>
            <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
              Price (PKR) *
            </label>
            <input
              type="number"
              required
              placeholder="e.g. 699"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full h-[48px] px-4 rounded-[12px] border border-[var(--ns-line)] text-[14.5px] outline-none focus:border-[var(--ns-green)]"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--ns-line)] flex items-center justify-end gap-3">
          <Link
            href="/admin/products"
            className="btn-secondary !min-h-[46px] !px-6 text-[14px]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary !min-h-[46px] !px-8 text-[14.5px] flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Product'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
