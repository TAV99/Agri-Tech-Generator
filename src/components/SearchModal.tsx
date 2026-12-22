import { useEffect, useMemo, useRef, useState } from 'react';
import { formatVND, PRODUCTS } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
}

export function SearchModal({ isOpen, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.compatibilityLabel.toLowerCase().includes(q) ||
        p.powerLabel.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm sản phẩm"
    >
      <div className="absolute inset-0 bg-charcoal/50" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl bg-surface border border-outline-variant rounded-lg shadow-xl overflow-hidden flex flex-col max-h-[75vh]">
        <div className="flex items-center gap-gutter-sm px-gutter-md py-3 border-b border-outline-variant">
          <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
            search
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm máy phát điện, mã SKU, pin DB1560, bộ sạc..."
            className="flex-1 bg-transparent font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="w-8 h-8 rounded flex items-center justify-center text-on-surface-variant hover:bg-surface-alt cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="overflow-y-auto divide-y divide-outline-variant">
          {filtered.length === 0 ? (
            <div className="py-12 px-gutter-lg text-center">
              <p className="font-title text-title-md text-on-surface">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Thử tìm với từ khóa: D12000iEP, 9kW, DB1560 hoặc C10000.
              </p>
            </div>
          ) : (
            filtered.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product.id);
                  onClose();
                  setQuery('');
                }}
                className="w-full px-gutter-md py-3 flex items-center gap-gutter-md hover:bg-surface-alt text-left transition-colors cursor-pointer"
              >
                <div className="w-14 h-14 rounded bg-surface-alt border border-outline-variant p-1 shrink-0 overflow-hidden">
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.shortName}
                    className="w-full h-full object-cover rounded-sm"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-body-sm text-primary">{product.sku}</span>
                    <span className="text-outline-variant" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant truncate">
                      {product.compatibilityLabel}
                    </span>
                  </div>
                  <p className="font-title text-title-md text-on-surface truncate">
                    {product.shortName}
                  </p>
                </div>
                <span className="font-label text-label-lg text-safety-orange tabular-nums shrink-0">
                  {formatVND(product.price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
