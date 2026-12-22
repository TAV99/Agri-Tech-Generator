import { FormEvent, useState } from 'react';
import { PROMO_CODES, VIETNAM_LOCATIONS, formatVND, getProductById } from '../data/catalog';
import { CartItem, OrderRecord, PaymentMethod, ShippingFormData } from '../types';
import { CheckoutStepper } from '../components/CheckoutStepper';
import { SafeImage } from '../components/SafeImage';

interface CheckoutPageProps {
  cart: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onSubmitOrder: (order: OrderRecord) => void;
  onBackToCatalog: () => void;
}

const DEFAULT_FORM: ShippingFormData = {
  fullName: '',
  phone: '',
  province: 'dong-thap',
  district: 'thap-muoi',
  ward: 'my-an',
  streetAddress: '',
  orderNote: '',
  needVat: false,
  vatCompany: '',
  vatMst: '',
  paymentMethod: 'vietqr',
  promoCode: '',
};

export function CheckoutPage({
  cart,
  onUpdateQty,
  onRemoveItem,
  onSubmitOrder,
  onBackToCatalog,
}: CheckoutPageProps) {
  const [form, setForm] = useState<ShippingFormData>(DEFAULT_FORM);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const detailedItems = cart.map((item) => ({
    ...item,
    product: getProductById(item.productId),
  }));
  const totalQty = detailedItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = detailedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discount = appliedPromo && PROMO_CODES[appliedPromo] ? PROMO_CODES[appliedPromo].amount : 0;
  const totalAmount = Math.max(0, subtotal - discount);
  const payableNow =
    form.paymentMethod === 'deposit20' ? Math.round(totalAmount * 0.2) : totalAmount;

  const provinceObj = VIETNAM_LOCATIONS[form.province];
  const districts = provinceObj ? Object.entries(provinceObj.districts) : [];
  const districtObj = provinceObj?.districts[form.district];
  const wards = districtObj?.wards ?? [];

  const handleProvinceChange = (newProvince: string) => {
    const pObj = VIETNAM_LOCATIONS[newProvince];
    const firstDistKey = pObj ? Object.keys(pObj.districts)[0] ?? '' : '';
    const firstWardVal =
      pObj && firstDistKey ? pObj.districts[firstDistKey]?.wards[0]?.value ?? '' : '';
    setForm((prev) => ({
      ...prev,
      province: newProvince,
      district: firstDistKey,
      ward: firstWardVal,
    }));
  };

  const handleDistrictChange = (newDistrict: string) => {
    const firstWardVal = provinceObj?.districts[newDistrict]?.wards[0]?.value ?? '';
    setForm((prev) => ({
      ...prev,
      district: newDistrict,
      ward: firstWardVal,
    }));
  };

  const handleApplyPromo = () => {
    const code = form.promoCode.trim().toUpperCase();
    if (!code) {
      setPromoFeedback({ type: 'err', text: 'Vui lòng nhập mã ưu đãi (ví dụ: CUULONG500).' });
      return;
    }
    const found = PROMO_CODES[code];
    if (found) {
      setAppliedPromo(code);
      setPromoFeedback({ type: 'ok', text: `Đã áp dụng: ${found.label}` });
    } else {
      setAppliedPromo(null);
      setPromoFeedback({
        type: 'err',
        text: 'Mã không hợp lệ. Thử mã CUULONG500 hoặc DAILY2026.',
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (detailedItems.length === 0) {
      setErrorMessage('Giỏ hàng đang trống. Vui lòng chọn ít nhất một sản phẩm.');
      return;
    }
    if (!form.fullName.trim() || !form.phone.trim() || !form.streetAddress.trim()) {
      setErrorMessage('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng cụ thể.');
      return;
    }
    setErrorMessage(null);

    const wardLabel = wards.find((w) => w.value === form.ward)?.label ?? '';
    const districtLabel = districtObj?.label ?? '';
    const provinceLabel = provinceObj?.label ?? '';
    const addressDisplay = [wardLabel, districtLabel, provinceLabel].filter(Boolean).join(', ');

    const randSuffix = String(Math.floor(1000 + Math.random() * 8999));
    const orderCode = `DH-2026-${randSuffix}`;
    const phoneClean = form.phone.replace(/\s+/g, '');
    const transferCode = `DH${randSuffix} ${phoneClean}`;

    const order: OrderRecord = {
      orderCode,
      transferCode,
      createdAt: new Date().toISOString(),
      items: detailedItems.map((entry) => ({
        productId: entry.product.id,
        sku: entry.product.sku,
        name: entry.product.shortName,
        image: entry.product.image,
        unitPrice: entry.product.price,
        quantity: entry.quantity,
      })),
      subtotal,
      discount,
      totalAmount,
      payableNow,
      paymentMethod: form.paymentMethod,
      shipping: { ...form },
      addressDisplay: form.streetAddress.trim()
        ? `${form.streetAddress.trim()}, ${addressDisplay}`
        : addressDisplay,
      status: form.paymentMethod === 'cod' ? 'confirmed_cod' : 'awaiting_payment',
    };

    onSubmitOrder(order);
  };

  const paymentOptions: Array<{
    value: PaymentMethod;
    icon: string;
    title: string;
    badge?: string;
    description: string;
  }> = [
    {
      value: 'vietqr',
      icon: 'qr_code_2',
      title: 'Chuyển khoản nhanh bằng mã VietQR',
      badge: 'Khuyên dùng · Xác nhận ngay',
      description: 'Quét mã QR bằng ứng dụng ngân hàng, không cần nhập tay số tài khoản.',
    },
    {
      value: 'deposit20',
      icon: 'account_balance_wallet',
      title: 'Đặt cọc trước 20% qua QR, phần còn lại thanh toán khi nhận máy',
      description:
        'Thanh toán phần còn lại trực tiếp cho kỹ thuật viên giao máy sau khi chạy thử đạt yêu cầu.',
    },
    {
      value: 'cod',
      icon: 'local_atm',
      title: 'Thanh toán tiền mặt khi nhận hàng (COD)',
      description: 'Kiểm tra tem niêm phong, phụ kiện và chạy thử tải thực tế trước khi thanh toán.',
    },
  ];

  return (
    <main className="flex-1 bg-surface-alt">
      <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        {/* 1. Top Progress Stepper */}
        <CheckoutStepper activeStep={2} />

        {/* 2. Main 2-Column Layout */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-[62fr_38fr] gap-gutter-xl items-start"
          noValidate
        >
          {/* Left Column */}
          <div className="flex flex-col gap-gutter-lg">
            {/* Card 1: Thông tin người nhận & Giao máy */}
            <section className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                  local_shipping
                </span>
                <h1 className="font-headline text-title-lg text-on-surface">
                  Thông tin người nhận &amp; Giao máy
                </h1>
              </header>

              {errorMessage && (
                <div
                  role="alert"
                  className="bg-safety-orange-tint border border-safety-orange/40 rounded p-gutter-sm flex items-center gap-gutter-xs text-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-safety-orange text-title-md shrink-0"
                    aria-hidden="true"
                  >
                    error
                  </span>
                  <span className="font-body text-body-sm">{errorMessage}</span>
                </div>
              )}

              {/* Full Name & Phone Number side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="full-name" className="font-label text-label-md text-on-surface">
                    Họ và tên *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Ví dụ: Nguyễn Văn Hùng"
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="font-label text-label-md text-on-surface">
                    Số điện thoại *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Ví dụ: 0918 456 789"
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary tabular-nums"
                  />
                </div>
              </div>

              {/* Address Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="province" className="font-label text-label-md text-on-surface">
                    Tỉnh / Thành phố *
                  </label>
                  <select
                    id="province"
                    value={form.province}
                    onChange={(e) => handleProvinceChange(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {Object.entries(VIETNAM_LOCATIONS).map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="district" className="font-label text-label-md text-on-surface">
                    Quận / Huyện *
                  </label>
                  <select
                    id="district"
                    value={form.district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {districts.map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ward" className="font-label text-label-md text-on-surface">
                    Phường / Xã *
                  </label>
                  <select
                    id="ward"
                    value={form.ward}
                    onChange={(e) => setForm((p) => ({ ...p, ward: e.target.value }))}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {wards.map((w) => (
                      <option key={w.value} value={w.value}>
                        {w.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Detailed Address */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="street-address" className="font-label text-label-md text-on-surface">
                  Địa chỉ nhận hàng cụ thể *
                </label>
                <input
                  id="street-address"
                  type="text"
                  required
                  value={form.streetAddress}
                  onChange={(e) => setForm((p) => ({ ...p, streetAddress: e.target.value }))}
                  placeholder="Địa chỉ nhận hàng cụ thể — nhà riêng, kho hoặc trạm bay"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Order Note */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="order-note" className="font-label text-label-md text-on-surface">
                  Ghi chú đơn hàng
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={form.orderNote}
                  onChange={(e) => setForm((p) => ({ ...p, orderNote: e.target.value }))}
                  placeholder="Ghi chú giao hàng, yêu cầu thời gian nhận máy"
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* VAT Invoice Checkbox Toggle */}
              <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
                <label className="flex items-start gap-gutter-sm cursor-pointer">
                  <input
                    id="vat-checkbox"
                    type="checkbox"
                    checked={form.needVat}
                    onChange={(e) => setForm((p) => ({ ...p, needVat: e.target.checked }))}
                    className="mt-0.5 w-4 h-4 accent-primary rounded-sm border-outline"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-md text-on-surface">
                      Yêu cầu xuất hóa đơn VAT cho công ty / Hợp tác xã
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Chọn mục này để hiển thị ô nhập Mã số thuế và tên đơn vị xuất hóa đơn điện tử.
                    </span>
                  </div>
                </label>

                {form.needVat && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="vat-company" className="font-label text-label-sm text-on-surface">
                        Tên công ty / HTX
                      </label>
                      <input
                        id="vat-company"
                        type="text"
                        value={form.vatCompany}
                        onChange={(e) => setForm((p) => ({ ...p, vatCompany: e.target.value }))}
                        placeholder="HTX Dịch vụ Nông nghiệp..."
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="vat-mst" className="font-label text-label-sm text-on-surface">
                        Mã số thuế
                      </label>
                      <input
                        id="vat-mst"
                        type="text"
                        value={form.vatMst}
                        onChange={(e) => setForm((p) => ({ ...p, vatMst: e.target.value }))}
                        placeholder="1400123456"
                        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-mono-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Card 2: Phương thức thanh toán */}
            <section className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                  payments
                </span>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Phương thức thanh toán
                </h2>
              </header>

              <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="Chọn phương thức thanh toán">
                {paymentOptions.map((option) => {
                  const isSelected = form.paymentMethod === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`rounded p-gutter-md flex items-start gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change ${
                        isSelected
                          ? 'border-2 border-primary bg-primary-tint'
                          : 'border border-outline-variant bg-surface hover:border-primary'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment-method"
                        value={option.value}
                        checked={isSelected}
                        onChange={() =>
                          setForm((p) => ({ ...p, paymentMethod: option.value }))
                        }
                        className="mt-1 accent-primary w-4 h-4"
                      />
                      <span
                        className="material-symbols-outlined text-primary text-headline-md shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        {option.icon}
                      </span>
                      <div className="flex-1 flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-gutter-sm">
                          <span className="font-title text-title-md text-on-surface">
                            {option.title}
                          </span>
                          {option.badge && (
                            <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-label text-label-sm">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {option.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Order Summary Card */}
          <aside className="lg:sticky lg:top-24 bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant">
              <h2 className="font-headline text-title-lg text-on-surface">Tóm tắt đơn hàng</h2>
              <span className="font-label text-label-sm text-primary bg-primary-tint px-2.5 py-1 rounded-full tabular-nums">
                {totalQty} sản phẩm
              </span>
            </header>

            {detailedItems.length === 0 ? (
              <div className="py-8 text-center flex flex-col items-center gap-2 border-b border-outline-variant">
                <p className="font-title text-title-md text-on-surface">Giỏ hàng đang trống</p>
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  Quay lại chọn sản phẩm
                </button>
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-outline-variant border-b border-outline-variant">
                {detailedItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-start gap-gutter-md py-gutter-sm first:pt-0 last:pb-gutter-md">
                    <div className="w-20 h-20 rounded bg-surface-alt border border-outline-variant p-1 shrink-0 overflow-hidden">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.shortName}
                        className="w-full h-full object-cover rounded-sm"
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-title text-title-md text-on-surface leading-snug">
                          {product.shortName}
                        </span>
                        {detailedItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Xóa ${product.shortName}`}
                            className="text-on-surface-variant hover:text-safety-orange cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              close
                            </span>
                          </button>
                        )}
                      </div>
                      <span className="font-mono text-mono-md text-on-surface-variant">
                        SKU: {product.sku}
                      </span>
                      <div className="flex items-center justify-between gap-gutter-sm pt-1">
                        <div className="inline-flex items-center border border-outline-variant rounded bg-surface-alt">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Giảm số lượng"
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
                            aria-label="Tăng số lượng"
                            className="w-7 h-7 flex items-center justify-center font-label text-label-lg text-on-surface hover:bg-surface cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-label text-label-lg text-on-surface tabular-nums">
                          {formatVND(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Promo Code Input */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-gutter-sm">
                <input
                  type="text"
                  aria-label="Mã giảm giá hoặc mã đại lý"
                  value={form.promoCode}
                  onChange={(e) => setForm((p) => ({ ...p, promoCode: e.target.value }))}
                  placeholder="Nhập mã ưu đãi / mã đại lý"
                  className="flex-1 rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-gutter-md py-2 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change ease-state-change shrink-0 cursor-pointer"
                >
                  <span>Áp dụng</span>
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`font-body text-body-sm ${
                    promoFeedback.type === 'ok' ? 'text-primary' : 'text-safety-orange-hover'
                  }`}
                >
                  {promoFeedback.text}
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="flex flex-col gap-gutter-sm py-gutter-sm border-y border-outline-variant">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">Tạm tính</span>
                <span className="font-label text-label-lg text-on-surface tabular-nums">
                  {formatVND(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">
                  Phí vận chuyển
                </span>
                <span className="font-label text-label-md text-primary text-right">
                  Miễn phí nội tỉnh / Hỗ trợ chành xe
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">Giảm giá</span>
                <span className="font-label text-label-lg text-on-surface tabular-nums">
                  {discount > 0 ? `-${formatVND(discount)}` : '0₫'}
                </span>
              </div>
              {form.paymentMethod === 'deposit20' && (
                <div className="flex items-center justify-between gap-gutter-sm pt-1 border-t border-outline-variant">
                  <span className="font-label text-label-md text-primary">
                    Cần đặt cọc trước (20%)
                  </span>
                  <span className="font-label text-label-lg text-primary tabular-nums">
                    {formatVND(payableNow)}
                  </span>
                </div>
              )}
            </div>

            {/* Bold Total */}
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-on-surface">
                {form.paymentMethod === 'deposit20' ? 'Thanh toán cọc:' : 'Tổng thanh toán:'}
              </span>
              <span className="font-headline text-headline-md text-safety-orange tabular-nums">
                {formatVND(payableNow)}
              </span>
            </div>

            {/* Large Full-Width Orange CTA Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-4 sm:px-gutter-lg py-4 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-md sm:text-label-lg transition-colors duration-state-change ease-state-change active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                {form.paymentMethod === 'cod' ? 'check_circle' : 'qr_code_2'}
              </span>
              <span>
                {form.paymentMethod === 'cod'
                  ? 'XÁC NHẬN ĐẶT HÀNG COD'
                  : 'XÁC NHẬN ĐẶT HÀNG & TẠO MÃ QR'}
              </span>
            </button>

            {/* Security Reassurance Line */}
            <div className="flex items-start gap-gutter-xs text-on-surface-variant pt-1">
              <span
                className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                aria-hidden="true"
              >
                lock
              </span>
              <p className="font-body text-body-sm">
                Thông tin được bảo mật. Kỹ thuật viên gọi xác nhận trước khi xuất kho.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}
