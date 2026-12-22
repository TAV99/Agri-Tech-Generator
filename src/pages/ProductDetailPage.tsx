import { useEffect, useState } from 'react';
import { IMAGES, PRODUCTS, formatVND } from '../data/catalog';
import { PageRoute, Product } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ProductDetailPageProps {
  product: Product;
  onBuyNow: (productId: string, quantity: number) => void;
  onOpenProduct: (productId: string) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type DetailTab = 'specs' | 'desc' | 'warranty';

export function ProductDetailPage({
  product,
  onBuyNow,
  onOpenProduct,
  onNavigate,
}: ProductDetailPageProps) {
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('specs');

  useEffect(() => {
    setSelectedThumb(0);
    setQty(1);
    setActiveTab('specs');
  }, [product.id]);

  const currentImg = product.gallery[selectedThumb] ?? product.gallery[0];
  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main id="product-top" className="flex-1">
      {/* 1. Breadcrumb Bar */}
      <div className="bg-surface-alt border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary cursor-pointer"
            >
              Trang chủ
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('home', 'catalog')}
              className="hover:text-primary cursor-pointer"
            >
              {product.category === 'generator' ? 'Máy phát điện nông nghiệp' : 'Phụ kiện & Pin'}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-label text-label-md text-on-surface">{product.shortName}</span>
          </nav>
        </div>
      </div>

      {/* 2. Above-the-Fold Product Overview (50/50 split) */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Media Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="relative bg-surface-alt border border-outline-variant rounded-lg p-gutter-md aspect-[4/3] overflow-hidden">
              <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary text-on-primary font-label text-label-sm">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                  verified
                </span>
                <span>Chính hãng · Sẵn kho</span>
              </span>
              <SafeImage
                src={currentImg.src}
                alt={currentImg.alt}
                fallbackTitle={product.shortName}
                className="w-full h-full object-cover rounded"
              />
            </div>

            {/* 4 Clickable Thumbnail Previews */}
            <div className="grid grid-cols-4 gap-gutter-sm">
              {product.gallery.map((thumb, idx) => {
                const isSelected = idx === selectedThumb;
                return (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedThumb(idx)}
                    aria-label={thumb.label}
                    className={`bg-surface-alt rounded p-1 aspect-[4/3] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-2 border-primary'
                        : 'border border-outline-variant hover:border-primary'
                    }`}
                  >
                    <SafeImage
                      src={thumb.src}
                      alt={thumb.alt}
                      fallbackTitle={thumb.label}
                      className="w-full h-full object-cover rounded-sm"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Purchase & Conversion Panel */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-on-surface text-balance">
                {product.name}
              </h1>

              {/* Meta Row */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1">
                <span className="font-mono text-mono-md text-on-surface-variant whitespace-nowrap">
                  Mã SP: {product.sku}
                </span>
                <span className="text-outline-variant hidden sm:inline" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 font-label text-label-md text-primary whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                  Tình trạng: {product.stockStatus}
                </span>
                <div className="inline-flex items-center gap-0.5 whitespace-nowrap">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined material-symbols-filled text-safety-orange text-title-md"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                  <span className="font-body text-body-sm text-on-surface-variant ml-1 tabular-nums">
                    ({product.reviewCount} đánh giá)
                  </span>
                </div>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-safety-orange-tint border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-baseline gap-gutter-md">
                <span className="font-headline text-headline-lg text-safety-orange tabular-nums">
                  {formatVND(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-body text-title-md text-on-surface-variant line-through tabular-nums">
                    {formatVND(product.originalPrice)}
                  </span>
                )}
                {savings > 0 && (
                  <span className="px-2 py-0.5 rounded bg-primary text-on-primary font-label text-label-sm tabular-nums">
                    Tiết kiệm {formatVND(savings)}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-on-surface">
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                  receipt_long
                </span>
                <span className="font-label text-label-md">Đã gồm VAT / Hỗ trợ xuất hóa đơn</span>
              </div>
            </div>

            {/* Key Specs Highlight */}
            <div className="border-t border-outline-variant pt-gutter-md">
              <h2 className="font-title text-title-md text-on-surface mb-gutter-sm">
                Thông số nổi bật
              </h2>
              <ul className="flex flex-col gap-gutter-sm">
                {product.highlights.map((line, i) => (
                  <li key={i} className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-on-surface">{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-stretch gap-gutter-sm">
                <div className="inline-flex items-center border border-outline-variant rounded bg-surface shrink-0">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    aria-label="Giảm số lượng"
                    className="w-11 h-12 flex items-center justify-center text-on-surface hover:bg-surface-alt font-label text-title-lg cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-label text-label-lg text-on-surface tabular-nums flex items-center justify-center">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((prev) => prev + 1)}
                    aria-label="Tăng số lượng"
                    className="w-11 h-12 flex items-center justify-center text-on-surface hover:bg-surface-alt font-label text-title-lg cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onBuyNow(product.id, qty)}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-4 sm:px-gutter-lg py-3 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-md sm:text-label-lg transition-colors duration-state-change ease-state-change active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                    qr_code_2
                  </span>
                  <span>MUA NGAY - THANH TOÁN QR</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact', 'inquiry-form')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface border border-primary text-primary hover:bg-primary-tint font-label text-label-md sm:text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  chat
                </span>
                <span>TƯ VẤN KỸ THUẬT QUA ZALO</span>
              </button>
            </div>

            {/* Commitment Strip (2x2 Grid) */}
            <div className="border-t border-outline-variant pt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  verified_user
                </span>
                <span className="font-label text-label-md text-on-surface">Bảo hành 12 tháng</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  autorenew
                </span>
                <span className="font-label text-label-md text-on-surface">
                  Đổi mới 7 ngày nếu lỗi NSX
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  engineering
                </span>
                <span className="font-label text-label-md text-on-surface">
                  Kỹ sư hướng dẫn vận hành
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  local_shipping
                </span>
                <span className="font-label text-label-md text-on-surface">
                  Giao toàn quốc 24-48h
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detailed Information Section (Tabs + Spec Table + Feature Breakdowns) */}
      <section id="details" className="scroll-mt-24 bg-surface-alt border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          {/* Tab Header */}
          <div
            role="tablist"
            aria-label="Thông tin chi tiết sản phẩm"
            className="flex flex-wrap items-center gap-gutter-sm border-b border-outline-variant pb-gutter-sm"
          >
            {(
              [
                { id: 'specs', label: 'Thông số kỹ thuật' },
                { id: 'desc', label: 'Mô tả chi tiết' },
                { id: 'warranty', label: 'Chính sách bảo hành' },
              ] as Array<{ id: DetailTab; label: string }>
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-gutter-md sm:px-gutter-lg py-2.5 rounded font-label text-label-md sm:text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panel 1: Specs & Feature Breakdown */}
          {activeTab === 'specs' && (
            <div role="tabpanel" className="animate-panel-enter flex flex-col gap-gutter-xl">
              <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden">
                <div className="px-gutter-lg py-gutter-md bg-primary text-on-primary flex items-center justify-between gap-gutter-md">
                  <h2 className="font-title text-title-lg">
                    Bảng Thông Số Kỹ Thuật — {product.shortName}
                  </h2>
                  <span className="font-mono text-mono-md shrink-0">REV 2026</span>
                </div>
                <table className="w-full text-left border-collapse">
                  <tbody>
                    {product.specs.map((row, idx) => (
                      <tr
                        key={row.label}
                        className={`${idx % 2 === 0 ? 'bg-surface' : 'bg-surface-alt'} ${
                          idx < product.specs.length - 1 ? 'border-b border-outline-variant' : ''
                        }`}
                      >
                        <th
                          scope="row"
                          className="w-1/2 px-gutter-lg py-3.5 font-label text-label-lg text-on-surface-variant"
                        >
                          {row.label}
                        </th>
                        <td
                          className={`w-1/2 px-gutter-lg py-3.5 tabular-nums ${
                            row.isMono
                              ? 'font-mono text-mono-md text-on-surface'
                              : row.highlight
                                ? 'font-label text-label-lg text-primary'
                                : 'font-label text-label-lg text-on-surface'
                          }`}
                        >
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Alternating Feature Breakdown Blocks */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-gutter-md">
                <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Tản nhiệt chủ động &amp; tiết kiệm nhiên liệu 15%
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                    Hệ thống phun xăng điện tử EFI kết hợp quạt gió tản nhiệt kép giúp DJI D12000iEP
                    duy trì công suất sạc DC 9000W ổn định ngay cả dưới trời nắng gắt 40°C ngoài
                    đồng ruộng, giảm tiêu hao xuống chỉ ~500 ml/kWh.
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-outline-variant">
                    <SafeImage
                      src={IMAGES.featureCoolingSystem}
                      alt="Hệ thống làm mát và động cơ EFI trên máy phát điện DJI D12000iEP"
                      fallbackTitle="Hệ thống tản nhiệt chủ động"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-gutter-md border-t border-outline-variant">
                <div className="lg:col-span-6 lg:order-2 flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Cảm biến bảo vệ thông minh, sạc liên tục cả ngày
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                    Tích hợp cảm biến tự ngắt khi quá tải, quá nhiệt hoặc thiếu dầu bôi trơn, bảo vệ
                    tuyệt đối bo mạch pin DB1560. Bình xăng 30L kết hợp bánh xe cao su đặc giúp di
                    chuyển dễ dàng trên bờ đê và sạc hơn 45 chu kỳ pin mỗi lần đổ đầy.
                  </p>
                </div>
                <div className="lg:col-span-6 lg:order-1">
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-outline-variant">
                    <SafeImage
                      src={IMAGES.fieldApplication}
                      alt="Đội bay phun thuốc sử dụng máy phát điện DJI D12000iEP tại ruộng lúa"
                      fallbackTitle="Vận hành sạc liên tục cả ngày"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab Panel 2: Mô tả chi tiết */}
          {activeTab === 'desc' && (
            <div
              role="tabpanel"
              className="animate-panel-enter bg-surface border border-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-md text-on-surface">
                {product.descriptionTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {product.descriptionBody}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                {product.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-sm text-on-surface">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tab Panel 3: Chính sách bảo hành */}
          {activeTab === 'warranty' && (
            <div
              role="tabpanel"
              className="animate-panel-enter bg-surface border border-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md"
            >
              <h2 className="font-headline text-headline-md text-on-surface">
                {product.warrantyTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {product.warrantyBody}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                <div>
                  <h3 className="font-title text-title-md text-primary">Đổi mới 7 ngày</h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Áp dụng ngay khi phát hiện lỗi phần cứng từ nhà sản xuất.
                  </p>
                </div>
                <div>
                  <h3 className="font-title text-title-md text-primary">Bảo hành 12 tháng</h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Hỗ trợ phụ tùng chính hãng sẵn kho tại TP. HCM, Cần Thơ, Đắk Lắk.
                  </p>
                </div>
                <div>
                  <h3 className="font-title text-title-md text-primary">Hỗ trợ lưu động</h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Kỹ sư tư vấn qua Zalo video call 24/7 ngay khi đang vận hành ngoài đồng.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Related Products Section (4-column horizontal row) */}
      <section id="related" className="scroll-mt-24 bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-xl">
            <h2 className="font-headline text-headline-lg text-on-surface">Sản phẩm liên quan</h2>
            <button
              type="button"
              onClick={() => onNavigate('home', 'catalog')}
              className="font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Xem tất cả
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {relatedProducts.map((rel) => (
              <article
                key={rel.id}
                className="h-full bg-surface border border-outline-variant rounded p-gutter-md flex flex-col justify-between gap-gutter-md hover:border-primary hover:-translate-y-0.5 hover:shadow-md transition-all duration-state-change ease-state-change"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(rel.id)}
                    className="bg-surface-alt rounded p-2 aspect-[4/3] overflow-hidden block w-full cursor-pointer"
                  >
                    <SafeImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      fallbackTitle={rel.shortName}
                      className="w-full h-full object-cover rounded-sm"
                    />
                  </button>
                  <span className="font-mono text-mono-md text-primary">{rel.sku}</span>
                  <h3 className="font-title text-title-md text-on-surface text-balance">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(rel.id)}
                      className="text-left hover:text-primary transition-colors cursor-pointer"
                    >
                      {rel.shortName}
                    </button>
                  </h3>
                  <span className="font-headline text-headline-md text-safety-orange tabular-nums">
                    {formatVND(rel.price)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProduct(rel.id)}
                  className="w-full inline-flex items-center justify-center px-gutter-md py-2 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span>Xem chi tiết</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
