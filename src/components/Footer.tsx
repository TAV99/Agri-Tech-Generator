import { COMPANY_INFO } from '../data/catalog';
import { PageRoute } from '../types';
import { ZaloQrSvg } from './QrSvgs';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenProduct: (productId: string) => void;
}

export function Footer({ onNavigate, onOpenProduct }: FooterProps) {
  return (
    <footer id="footer" className="bg-charcoal text-on-charcoal">
      <div className="max-w-[1280px] mx-auto px-page-margin py-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        {/* Company Info */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-gutter-sm w-fit cursor-pointer"
          >
            <div className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                bolt
              </span>
            </div>
            <span className="font-headline text-title-lg text-on-charcoal">
              {COMPANY_INFO.brandName}
            </span>
          </button>
          <p className="font-body text-body-sm text-outline">
            {COMPANY_INFO.legalName} — Đơn vị phân phối chính thức máy phát điện nông nghiệp công suất
            cao, trạm sạc DJI Agras và thiết bị cơ giới hóa đồng ruộng.
          </p>
          <p className="font-mono text-mono-md text-on-charcoal tabular-nums">
            MST: {COMPANY_INFO.mst}
          </p>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-title text-title-md text-on-charcoal mb-1">Liên kết nhanh</h3>
          <button
            type="button"
            onClick={() => onOpenProduct('dji-d12000iep')}
            className="font-body text-body-sm text-outline hover:text-on-charcoal cursor-pointer"
          >
            Máy phát điện DJI D12000iEP
          </button>
          <button
            type="button"
            onClick={() => onOpenProduct('dji-d12000ie')}
            className="font-body text-body-sm text-outline hover:text-on-charcoal cursor-pointer"
          >
            Máy phát điện DJI D12000iE
          </button>
          <button
            type="button"
            onClick={() => onOpenProduct('dji-db1560')}
            className="font-body text-body-sm text-outline hover:text-on-charcoal cursor-pointer"
          >
            Phụ kiện &amp; Pin máy bay nông nghiệp
          </button>
          <button
            type="button"
            onClick={() => onNavigate('product', 'details')}
            className="font-body text-body-sm text-outline hover:text-on-charcoal cursor-pointer"
          >
            Chính sách bảo hành 12 tháng
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'inquiry-form')}
            className="font-body text-body-sm text-outline hover:text-on-charcoal cursor-pointer"
          >
            Đăng ký làm đại lý toàn quốc
          </button>
        </div>

        {/* Showroom Addresses */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-charcoal mb-1">
            Hệ thống Showroom &amp; Kho
          </h3>
          <p className="font-body text-body-sm text-outline">
            <strong className="text-on-charcoal">TP. Hồ Chí Minh:</strong> Số 258 Quốc lộ 1A, P. Tân
            Tạo, Q. Bình Tân, TP. HCM
          </p>
          <p className="font-body text-body-sm text-outline">
            <strong className="text-on-charcoal">ĐBSCL (Cần Thơ):</strong> 112 Nguyễn Văn Cừ, Q.
            Ninh Kiều, TP. Cần Thơ
          </p>
          <p className="font-label text-label-md text-on-charcoal tabular-nums pt-1">
            Hotline: {COMPANY_INFO.hotline}
          </p>
        </div>

        {/* Zalo QR Code Box */}
        <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-charcoal">Quét Zalo OA</h3>
          <div className="bg-surface p-2.5 rounded border border-outline-variant flex flex-col items-center gap-1.5">
            <ZaloQrSvg />
            <span className="font-label text-label-sm text-on-surface">Báo giá nhanh 24/7</span>
          </div>
        </div>
      </div>

      <div className="border-t border-on-surface-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin pt-4 pb-20 flex flex-wrap items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-outline">
            © 2026 Cửu Long Agri. Bản quyền thuộc Công ty TNHH Công nghệ Nông nghiệp Cửu Long.
          </p>
          <span className="font-label text-label-sm text-outline">Đã thông báo Bộ Công Thương</span>
        </div>
      </div>
    </footer>
  );
}

export function MinimalCheckoutFooter() {
  return (
    <footer className="bg-charcoal text-on-charcoal border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-outline">
          © 2026 Cửu Long Agri · MST: {COMPANY_INFO.mst} · Số 258 Quốc lộ 1A, P. Tân Tạo, Q. Bình
          Tân, TP. HCM
        </p>
        <span className="font-label text-label-sm text-outline tabular-nums">
          Hotline hỗ trợ: {COMPANY_INFO.hotline}
        </span>
      </div>
    </footer>
  );
}
