import { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO, formatVND } from '../data/catalog';
import { OrderRecord } from '../types';
import { CheckoutStepper } from '../components/CheckoutStepper';
import { VietQrSvg } from '../components/QrSvgs';
import { SafeImage } from '../components/SafeImage';

interface VietQrPageProps {
  order: OrderRecord;
  onMarkPaid: () => void;
  onBackHome: () => void;
  onGoContact: () => void;
  onNotify: (msg: string) => void;
}

export function VietQrPage({
  order,
  onMarkPaid,
  onBackHome,
  onGoContact,
  onNotify,
}: VietQrPageProps) {
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 52);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const qrSvgRef = useRef<SVGSVGElement | null>(null);

  const isCompleted = order.status === 'paid' || order.status === 'confirmed_cod';

  useEffect(() => {
    if (isCompleted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isCompleted]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleCopy = (key: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1500);
  };

  const handleDownloadQr = () => {
    const svg = qrSvgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `VietQR-${order.orderCode}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify(`Đã tải mã QR đơn hàng ${order.orderCode}`);
  };

  const firstItem = order.items[0];
  const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);

  if (isCompleted) {
    return (
      <main className="flex-1 bg-surface-alt">
        <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          <CheckoutStepper activeStep={4} maxWidthClass="max-w-[1040px]" />

          <section className="max-w-[1040px] w-full mx-auto bg-surface border border-outline-variant rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-primary-tint text-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined material-symbols-filled text-[40px]"
                aria-hidden="true"
              >
                check_circle
              </span>
            </div>
            <h1 className="font-headline text-headline-lg text-on-surface">
              {order.status === 'confirmed_cod'
                ? 'Đặt hàng COD thành công!'
                : 'Đã ghi nhận xác nhận chuyển khoản!'}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-xl">
              Mã đơn hàng{' '}
              <span className="font-mono text-mono-md text-primary font-semibold">
                #{order.orderCode}
              </span>{' '}
              đang được kỹ thuật viên Cửu Long Agri xử lý. Chúng tôi sẽ gọi tới số{' '}
              <strong className="text-on-surface tabular-nums">{order.shipping.phone}</strong> trong
              vòng 15 phút để chốt lịch giao máy &amp; chạy thử tận nơi.
            </p>

            <div className="w-full max-w-xl border border-outline-variant rounded-lg divide-y divide-outline-variant text-left mt-2 overflow-hidden">
              <div className="px-gutter-md py-3 bg-surface-alt flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-on-surface-variant">Người nhận</span>
                <span className="font-label text-label-md text-on-surface text-right">
                  {order.shipping.fullName} · {order.shipping.phone}
                </span>
              </div>
              <div className="px-gutter-md py-3 bg-surface flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-on-surface-variant">Địa chỉ giao</span>
                <span className="font-body text-body-sm text-on-surface text-right">
                  {order.addressDisplay}
                </span>
              </div>
              <div className="px-gutter-md py-3 bg-surface-alt flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-on-surface-variant">Sản phẩm</span>
                <span className="font-label text-label-md text-on-surface text-right">
                  {firstItem?.name} (SL: {totalQty})
                </span>
              </div>
              <div className="px-gutter-md py-3 bg-surface flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-on-surface-variant">
                  {order.paymentMethod === 'deposit20'
                    ? 'Số tiền đặt cọc (20%)'
                    : 'Tổng giá trị đơn'}
                </span>
                <span className="font-headline text-headline-md text-safety-orange tabular-nums">
                  {formatVND(order.payableNow)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-4">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary hover:bg-primary-dark text-on-primary font-label text-label-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  home
                </span>
                <span>Quay về trang chủ</span>
              </button>
              <button
                type="button"
                onClick={onGoContact}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  support_agent
                </span>
                <span>Liên hệ hỗ trợ kỹ thuật</span>
              </button>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-surface-alt">
      <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Checkout Progress Stepper (Step 3 Active) */}
        <CheckoutStepper activeStep={3} maxWidthClass="max-w-[1040px]" />

        {/* 1. Order Status Banner */}
        <div className="max-w-[1040px] w-full mx-auto bg-primary-tint border border-primary/25 rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined material-symbols-filled text-primary text-headline-md shrink-0"
              aria-hidden="true"
            >
              check_circle
            </span>
            <h1 className="font-title text-title-md text-on-primary-tint">
              Đơn hàng{' '}
              <span className="font-mono text-mono-md tabular-nums">#{order.orderCode}</span> đã
              được tạo thành công!
            </h1>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-primary/30">
            <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
              schedule
            </span>
            <span className="font-label text-label-md text-on-surface tabular-nums">
              Mã QR có hiệu lực trong{' '}
              <span className="text-primary">
                {mins}:{secs}
              </span>
            </span>
          </div>
        </div>

        {/* 2. Centered 2-Column Payment Card */}
        <section className="max-w-[1040px] w-full mx-auto bg-surface border border-outline-variant rounded-lg p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: QR Scanner Panel */}
          <div className="lg:col-span-5 flex flex-col items-center gap-gutter-md lg:border-r lg:border-outline-variant lg:pr-gutter-xl">
            <h2 className="font-headline text-title-lg text-on-surface text-center">
              Quét mã QR để thanh toán
            </h2>

            {/* Official VietQR / Napas 247 Framed Card */}
            <div className="w-full max-w-[364px] bg-surface border-2 border-primary rounded-lg p-gutter-md flex flex-col items-center gap-gutter-sm">
              <div className="w-full flex items-center justify-between border-b border-outline-variant pb-2">
                <span className="font-headline text-label-md text-primary tracking-wide whitespace-nowrap">
                  {COMPANY_INFO.bankShort}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant whitespace-nowrap">
                  NAPAS 247
                </span>
              </div>

              <div className="relative p-3 bg-surface">
                <div
                  className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary rounded-tl-sm"
                  aria-hidden="true"
                />
                <div
                  className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary rounded-tr-sm"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary rounded-bl-sm"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary rounded-br-sm"
                  aria-hidden="true"
                />

                <VietQrSvg orderCode={order.orderCode} svgRef={qrSvgRef} />
              </div>

              <div className="w-full pt-2 border-t border-outline-variant flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-on-surface-variant whitespace-nowrap">
                  {order.paymentMethod === 'deposit20' ? 'Số tiền cọc (20%)' : 'Số tiền cần chuyển'}
                </span>
                <span className="font-headline text-title-lg sm:text-headline-md text-safety-orange tabular-nums whitespace-nowrap">
                  {formatVND(order.payableNow)}
                </span>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div className="w-full max-w-[364px] grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-sm transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] leading-none shrink-0" aria-hidden="true">
                  download
                </span>
                <span>Tải mã QR về máy</span>
              </button>
              <button
                type="button"
                onClick={() => setShowGuideModal(true)}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded border border-outline-variant text-on-surface hover:border-primary font-label text-label-sm transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] leading-none shrink-0" aria-hidden="true">
                  help_outline
                </span>
                <span>Hướng dẫn quét mã</span>
              </button>
            </div>

            {/* Bank Compatibility Strip */}
            <div className="w-full flex flex-col items-center gap-1 pt-2 text-center">
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                Hỗ trợ tất cả ứng dụng Ngân hàng &amp; Ví điện tử tại Việt Nam
              </p>
              <p className="font-label text-label-sm text-on-surface">
                MB Bank · Vietcombank · Agribank · BIDV · MoMo
              </p>
            </div>
          </div>

          {/* Right Column: Manual Transfer Details & Live Verification */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface">
              Hoặc chuyển khoản thủ công theo thông tin
            </h2>

            {/* Key-Value Table with Copy Buttons */}
            <div className="border border-outline-variant rounded-lg divide-y divide-outline-variant overflow-hidden">
              <div className="px-gutter-md py-3 bg-surface-alt flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-on-surface-variant shrink-0">
                  Ngân hàng
                </span>
                <span className="font-label text-label-md text-on-surface text-right">
                  {COMPANY_INFO.bankName}
                </span>
              </div>

              <div className="px-gutter-md py-3 bg-surface flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-on-surface-variant shrink-0">
                  Chủ tài khoản
                </span>
                <span className="font-label text-label-md text-on-surface text-right">
                  {COMPANY_INFO.accountHolder}
                </span>
              </div>

              <div className="px-gutter-md py-3 bg-surface-alt flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-on-surface-variant shrink-0">
                  Số tài khoản
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-title-md text-on-surface tabular-nums">
                    {COMPANY_INFO.accountNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('acct', COMPANY_INFO.accountNumberRaw)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface border border-outline-variant hover:border-primary text-primary font-label text-label-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      {copiedKey === 'acct' ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedKey === 'acct' ? 'Đã chép' : 'Sao chép'}</span>
                  </button>
                </div>
              </div>

              <div className="px-gutter-md py-3 bg-surface flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-on-surface-variant shrink-0">
                  Số tiền
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-headline text-headline-md text-safety-orange tabular-nums">
                    {formatVND(order.payableNow)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('amount', String(order.payableNow))}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-alt border border-outline-variant hover:border-primary text-primary font-label text-label-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      {copiedKey === 'amount' ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedKey === 'amount' ? 'Đã chép' : 'Sao chép'}</span>
                  </button>
                </div>
              </div>

              <div className="px-gutter-md py-3.5 bg-surface-alt flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-on-surface-variant shrink-0">
                  Nội dung chuyển khoản
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <span className="px-3 py-1 rounded-full bg-safety-orange-tint border border-safety-orange/40 font-mono text-mono-md text-on-surface tabular-nums">
                    {order.transferCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('memo', order.transferCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface border border-outline-variant hover:border-primary text-primary font-label text-label-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      {copiedKey === 'memo' ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedKey === 'memo' ? 'Đã chép' : 'Sao chép'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Warning Note Box */}
            <div className="bg-safety-orange-tint border border-safety-orange/30 rounded p-gutter-md flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-safety-orange text-title-lg shrink-0 mt-0.5"
                aria-hidden="true"
              >
                info
              </span>
              <p className="font-body text-body-sm text-on-surface">
                Vui lòng giữ nguyên nội dung chuyển khoản để hệ thống tự động đối soát đơn hàng
                trong 1–3 phút.
              </p>
            </div>

            {/* Live Status Indicator */}
            <div className="flex items-center gap-gutter-sm py-1">
              <svg
                className="w-5 h-5 text-primary animate-spin shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-label text-label-md text-on-surface">
                Đang chờ hệ thống xác nhận giao dịch...
              </span>
            </div>

            {/* Action Buttons at Bottom Right */}
            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={onGoContact}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  chat
                </span>
                <span>Gửi biên lai qua Zalo ngay</span>
              </button>
              <button
                type="button"
                onClick={onMarkPaid}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded bg-primary hover:bg-primary-dark text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change active:scale-[0.99] whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>Tôi đã chuyển khoản</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Bottom Compact Order Recap */}
        <section
          id="recap"
          className="max-w-[1040px] w-full mx-auto bg-surface border border-outline-variant rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-md">
            {firstItem && (
              <SafeImage
                src={firstItem.image}
                alt={firstItem.name}
                fallbackTitle={firstItem.name}
                className="w-12 h-12 rounded border border-outline-variant object-cover shrink-0"
              />
            )}
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-surface">
                {firstItem?.name} (SL: {totalQty})
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Người nhận: {order.shipping.fullName} · {order.shipping.phone}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-xs text-on-surface-variant">
            <span
              className="material-symbols-outlined text-primary text-title-md shrink-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="font-body text-body-sm text-on-surface">{order.addressDisplay}</span>
          </div>
        </section>
      </div>

      {/* Scan Guide Modal */}
      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Hướng dẫn quét mã VietQR"
        >
          <div
            className="absolute inset-0 bg-charcoal/50"
            onClick={() => setShowGuideModal(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md bg-surface border border-outline-variant rounded-lg p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant">
              <h3 className="font-headline text-title-lg text-on-surface">
                Hướng dẫn quét mã VietQR
              </h3>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Đóng hướng dẫn"
                className="w-8 h-8 rounded flex items-center justify-center text-on-surface-variant hover:bg-surface-alt cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <ol className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface list-decimal list-inside">
              <li>Mở ứng dụng Ngân hàng (MB Bank, Vietcombank, Agribank, BIDV...) hoặc ví MoMo.</li>
              <li>Chọn tính năng <strong>Quét mã QR</strong> trên màn hình chính.</li>
              <li>Hướng camera vào mã VietQR bên trái (hoặc tải ảnh QR về máy để chọn từ thư viện).</li>
              <li>Kiểm tra đúng số tiền <strong>{formatVND(order.payableNow)}</strong> và nội dung chuyển khoản <strong>{order.transferCode}</strong>.</li>
              <li>Xác nhận chuyển khoản và bấm nút <strong>Tôi đã chuyển khoản</strong>.</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 rounded bg-primary hover:bg-primary-dark text-on-primary font-label text-label-md cursor-pointer"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
