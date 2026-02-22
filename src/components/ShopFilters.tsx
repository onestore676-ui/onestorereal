"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import {
  PRICE_RANGES,
  STORES,
  MATERIALS,
  SIZES,
  SUBCATEGORIES,
} from "@/lib/shopFilters";

function ChevronDown({
  open,
  className,
}: {
  open: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`transition-transform ${open ? "rotate-180" : ""} ${className ?? ""}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function FilterSection({
  title,
  open: initialOpen,
  children,
}: {
  title: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(initialOpen ?? true);

  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-[var(--color-ink)]"
      >
        {title}
        <ChevronDown open={open} />
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}

function CheckboxItem({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  count?: number;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 py-1.5 text-sm text-[var(--color-ink)] hover:text-[var(--color-accent)]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
      />
      <span>
        {label}
        {count != null && (
          <span className="ml-1 text-[var(--color-muted)]">({count})</span>
        )}
      </span>
    </label>
  );
}

export function ShopFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const getArray = useCallback(
    (key: string): string[] => {
      const v = searchParams.get(key);
      return v ? v.split(",").filter(Boolean) : [];
    },
    [searchParams]
  );

  const getNumber = useCallback(
    (key: string): number | undefined => {
      const v = searchParams.get(key);
      return v ? parseInt(v, 10) : undefined;
    },
    [searchParams]
  );

  const updateParams = useCallback(
    (updates: Record<string, string | string[] | undefined>) => {
      const next = new URLSearchParams(searchParams);

      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || (Array.isArray(value) && value.length === 0)) {
          next.delete(key);
        } else if (Array.isArray(value)) {
          next.set(key, value.join(","));
        } else {
          next.set(key, value);
        }
      }

      router.push(`/shop?${next.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const toggleInArray = useCallback(
    (key: string, item: string, checked: boolean) => {
      const current = getArray(key);
      const next = checked
        ? [...current, item]
        : current.filter((x) => x !== item);
      updateParams({ [key]: next });
    },
    [getArray, updateParams]
  );

  const selectedStores = getArray("store");
  const selectedMaterials = getArray("material");
  const selectedSizes = getArray("size");
  const selectedSubcategories = getArray("subcategory");
  const priceMin = getNumber("price_min");
  const priceMax = getNumber("price_max");

  const clearAll = () => {
    const category = searchParams.get("category");
    const url = category ? `/shop?category=${category}` : "/shop";
    router.push(url, { scroll: false });
  };

  const hasFilters =
    selectedStores.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedSizes.length > 0 ||
    selectedSubcategories.length > 0 ||
    priceMin != null ||
    priceMax != null;

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="sticky top-24 space-y-1">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Filters
          </h2>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs text-[var(--color-accent)] hover:underline"
            >
              Clear all
            </button>
          )}
        </div>

        <nav className="space-y-0">
          <FilterSection title="Price" open={true}>
            <div className="space-y-2">
              {PRICE_RANGES.map(({ label, min, max }) => {
                const isActive =
                  priceMin === min &&
                  (max === null
                    ? priceMax == null
                    : priceMax === max);
                return (
                  <CheckboxItem
                    key={label}
                    label={label}
                    checked={isActive}
                    onChange={(checked) => {
                      if (checked) {
                        updateParams({
                          price_min: min.toString(),
                          price_max: max != null ? max.toString() : undefined,
                        });
                      } else if (isActive) {
                        updateParams({
                          price_min: undefined,
                          price_max: undefined,
                        });
                      }
                    }}
                  />
                );
              })}
            </div>
          </FilterSection>

          <FilterSection title="Stores" open={true}>
            <div className="max-h-48 space-y-1 overflow-y-auto">
              {STORES.map((store) => (
                <CheckboxItem
                  key={store}
                  label={store}
                  checked={selectedStores.includes(store)}
                  onChange={(checked) =>
                    toggleInArray("store", store, checked)
                  }
                />
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Fabric Material" open={true}>
            <div className="max-h-48 space-y-1 overflow-y-auto">
              {MATERIALS.map((material) => (
                <CheckboxItem
                  key={material}
                  label={material}
                  checked={selectedMaterials.includes(material)}
                  onChange={(checked) =>
                    toggleInArray("material", material, checked)
                  }
                />
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Sizes" open={false}>
            <div className="max-h-48 space-y-1 overflow-y-auto">
              {SIZES.map((size) => (
                <CheckboxItem
                  key={size}
                  label={size}
                  checked={selectedSizes.includes(size)}
                  onChange={(checked) =>
                    toggleInArray("size", size, checked)
                  }
                />
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Categories" open={true}>
            <p className="mb-2 text-xs text-[var(--color-muted)]">
              Shoes, Jewelry, Shirts, Formal, Fragrances & more
            </p>
            <div className="max-h-48 space-y-1 overflow-y-auto">
              {SUBCATEGORIES.map((sub) => (
                <CheckboxItem
                  key={sub}
                  label={sub}
                  checked={selectedSubcategories.includes(sub)}
                  onChange={(checked) =>
                    toggleInArray("subcategory", sub, checked)
                  }
                />
              ))}
            </div>
          </FilterSection>
        </nav>
      </div>
    </aside>
  );
}
