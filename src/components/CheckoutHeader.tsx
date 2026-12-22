import { COMPANY_INFO } from '../data/catalog';
import { PageRoute } from '../types';

interface CheckoutHeaderProps {
  mode: 'checkout' | 'vietqr';
  onNavigate: (page: PageRoute) => void;
  onBack: () => void;
}

export function CheckoutHeader({ mode, onNavigate, onBack }: CheckoutHeaderProps) {
  const isQr = mode === 'vietqr';

  return (
    <header className="bg-surface border-b border-outline-variant sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-sm shrink-0 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              bolt
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-primary tracking-tight leading-none whitespace-nowrap">
              {COMPANY_INFO.brandName}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
              {isQr ? 'Cổng thanh toán VietQR 24/7' : 'Đặt hàng & Thanh toán an toàn'}
            </span>
          </div>
        </button>

        <div className="flex items-center gap-gutter-lg shrink-0">
          <button
            type="button"
            onClick={onBack}
            className="hidden sm:inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>{isQr ? 'Quay lại thông tin đặt hàng' : 'Quay lại trang sản phẩm'}</span>
          </button>

          <a
            href={`tel:${COMPANY_INFO.hotlineRaw}`}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary-tint text-on-primary-tint border border-primary/20 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
              support_agent
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-label text-label-sm text-on-surface-variant">
                {isQr ? 'Hỗ trợ đối soát 24/7' : 'Hỗ trợ đặt hàng 24/7'}
              </span>
              <span className="font-label text-label-lg text-primary tabular-nums">
                {COMPANY_INFO.hotline}
              </span>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
}
