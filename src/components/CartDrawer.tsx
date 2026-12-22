import { useEffect } from 'react';
import { formatVND, getProductById } from '../data/catalog';
import { CartItem } from '../types';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onOpenProduct: (productId: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onOpenProduct,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const detailed = items.map((item) => ({
    ...item,
    product: getProductById(item.productId),
  }));
  const totalCount = detailed.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = detailed.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Giỏ hàng">
      <div
        className="absolute inset-0 bg-charcoal/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col border-l border-outline-variant shadow-xl">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
              shopping_cart
            </span>
            <h2 className="font-headline text-title-lg text-on-surface">
              Giỏ hàng ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="w-9 h-9 rounded flex items-center justify-center text-on-surface-variant hover:bg-surface-alt hover:text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
          {detailed.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16 gap-gutter-sm">
              <span className="material-symbols-outlined text-[48px] text-outline" aria-hidden="true">
                shopping_bag
              </span>
              <p className="font-title text-title-md text-on-surface">Giỏ hàng đang trống</p>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
                Chọn máy phát điện nông nghiệp hoặc phụ kiện DJI Agras để thêm vào đơn hàng.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-gutter-lg py-2.5 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-md cursor-pointer"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          ) : (
            detailed.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-gutter-md pb-gutter-md border-b border-outline-variant last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(product.id);
                  }}
                  className="w-20 h-20 rounded bg-surface-alt border border-outline-variant p-1 shrink-0 overflow-hidden cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.shortName}
                    className="w-full h-full object-cover rounded-sm"
                  />
                </button>
                <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProduct(product.id);
                      }}
                      className="text-left font-title text-title-md text-on-surface hover:text-primary leading-snug cursor-pointer"
                    >
                      {product.shortName}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Xóa ${product.shortName}`}
                      className="text-on-surface-variant hover:text-safety-orange shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                  <span className="font-mono text-body-sm text-on-surface-variant">
                    SKU: {product.sku}
                  </span>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="inline-flex items-center border border-outline-variant rounded bg-surface-alt">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Giảm số lượng ${product.shortName}`}
                        className="w-7 h-7 flex items-center justify-center font-label text-label-lg text-on-surface hover:bg-surface cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-label text-label-md text-on-surface tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Tăng số lượng ${product.shortName}`}
                        className="w-7 h-7 flex items-center justify-center font-label text-label-lg text-on-surface hover:bg-surface cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-label text-label-lg text-safety-orange tabular-nums">
                      {formatVND(product.price * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {detailed.length > 0 && (
          <div className="border-t border-outline-variant bg-surface-alt px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-baseline justify-between">
              <span className="font-body text-body-md text-on-surface-variant">Tạm tính</span>
              <span className="font-headline text-headline-md text-safety-orange tabular-nums">
                {formatVND(subtotal)}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Miễn phí vận chuyển nội tỉnh / Hỗ trợ chành xe toàn quốc.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                qr_code_2
              </span>
              <span>Tiến hành đặt hàng</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
