import { IMAGES, PRODUCTS, formatVND } from '../data/catalog';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onOpenProduct: (productId: string) => void;
  onBuyNow: (productId: string, quantity?: number) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onDownloadPriceList: () => void;
}

export function HomePage({
  onOpenProduct,
  onBuyNow,
  onNavigate,
  onDownloadPriceList,
}: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeaturedOnHome);

  return (
    <main id="top" className="flex-1">
      {/* 3. Hero Banner (Split Layout) */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Máy Phát Điện Nông Nghiệp Công Suất Cao
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Giải pháp sạc siêu tốc 9 phút cho máy bay phun thuốc DJI Agras và vận hành thiết bị nhà
              nông bền bỉ ngoài đồng ruộng.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange"
              >
                <span>Xem máy phát điện chủ lực</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('contact', 'inquiry-form')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface border border-primary text-primary hover:bg-primary-tint font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span>Nhận báo giá đại lý</span>
              </button>
            </div>
          </div>

          {/* Right Visual + Clean Spec Strip */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-outline-variant bg-surface-alt">
              <SafeImage
                src={IMAGES.heroGenerator}
                alt="Máy phát điện biến tần công suất cao DJI D12000iEP dành cho máy bay nông nghiệp"
                fallbackTitle="DJI D12000iEP — Máy phát điện biến tần 12kW"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant py-gutter-xs">
              <div className="px-2 py-2 sm:py-0 flex items-center justify-center gap-1.5 whitespace-nowrap">
                <span
                  className="material-symbols-outlined text-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  bolt
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  Công suất 12.000W
                </span>
              </div>
              <div className="px-2 py-2 sm:py-0 flex items-center justify-center gap-1.5 whitespace-nowrap">
                <span
                  className="material-symbols-outlined text-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  timer
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  Sạc nhanh 9-12 phút
                </span>
              </div>
              <div className="px-2 py-2 sm:py-0 flex items-center justify-center gap-1.5 whitespace-nowrap">
                <span
                  className="material-symbols-outlined text-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  local_gas_station
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  Bình xăng 30L
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trust Strip (Airy 4-column bar) */}
      <section className="bg-surface-alt border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg lg:gap-0 lg:divide-x lg:divide-outline-variant">
          <div className="lg:pr-5 flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              verified
            </span>
            <div>
              <h2 className="font-title text-title-md text-on-surface">Hàng chính hãng 100%</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Đầy đủ CO/CQ, xuất hóa đơn VAT
              </p>
            </div>
          </div>

          <div className="lg:px-5 flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              local_shipping
            </span>
            <div>
              <h2 className="font-title text-title-md text-on-surface">Giao máy tận vườn</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Vận chuyển &amp; bàn giao 63 tỉnh thành
              </p>
            </div>
          </div>

          <div className="lg:px-5 flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              engineering
            </span>
            <div>
              <h2 className="font-title text-title-md text-on-surface">Hỗ trợ kỹ thuật 24/7</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Đội ngũ kỹ sư hướng dẫn trực tiếp
              </p>
            </div>
          </div>

          <div className="lg:pl-5 flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              inventory_2
            </span>
            <div>
              <h2 className="font-title text-title-md text-on-surface">Linh kiện sẵn kho</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Phụ tùng, nhớt, bugi thay thế ngay
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Flagship Product Spotlight & Catalog Grid */}
      <section id="catalog" className="scroll-mt-24 bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Dòng Máy Phát Điện Nông Nghiệp Nổi Bật
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Thông số thực tế đo kiểm tại đồng ruộng, sẵn hàng giao ngay tại kho TP.HCM và Cần
                Thơ.
              </p>
            </div>
            <button
              type="button"
              onClick={onDownloadPriceList}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>Tải bảng giá B2B PDF</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="h-full bg-surface border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary hover:-translate-y-0.5 hover:shadow-md transition-all duration-state-change ease-state-change"
              >
                <div className="flex flex-col gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="bg-surface-alt rounded p-gutter-sm aspect-[4/3] overflow-hidden block w-full cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.shortName}
                      className="w-full h-full object-cover rounded-sm"
                    />
                  </button>
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-md text-primary">{product.sku}</span>
                      {product.badge && (
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                            product.badge.variant === 'primary'
                              ? 'bg-primary-tint text-on-primary-tint'
                              : 'bg-surface-alt text-on-surface-variant'
                          }`}
                        >
                          {product.badge.text}
                        </span>
                      )}
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="text-left hover:text-primary transition-colors cursor-pointer"
                      >
                        {product.shortName}
                      </button>
                    </h3>
                  </header>
                  <div className="grid grid-cols-1 gap-gutter-xs py-gutter-sm border-y border-outline-variant">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Công suất:
                      </span>
                      <span className="font-label text-label-md text-on-surface tabular-nums text-right">
                        {product.powerLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Trọng lượng:
                      </span>
                      <span className="font-label text-label-md text-on-surface tabular-nums text-right">
                        {product.weightLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Tương thích:
                      </span>
                      <span className="font-label text-label-md text-on-surface text-right">
                        {product.compatibilityLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Giá niêm yết
                    </span>
                    <span className="font-headline text-headline-md text-safety-orange tabular-nums">
                      {formatVND(product.price)}
                    </span>
                  </div>
                </div>
                <footer className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded border border-primary text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Xem chi tiết</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(product.id, 1)}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-md transition-colors duration-state-change ease-state-change active:scale-[0.98] whitespace-nowrap cursor-pointer"
                  >
                    <span>Mua ngay</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Application & Value Section (2-column) */}
      <section id="why-us" className="scroll-mt-24 bg-surface-alt border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Value Points */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Vì sao đội bay &amp; nhà nông tin dùng máy phát điện Cửu Long?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Thiết kế chuyên biệt cho điều kiện nắng nóng, bụi bặm và bờ ruộng gồ ghề tại Việt
                Nam, đảm bảo tiến độ phun xịt liên tục không gián đoạn.
              </p>
            </div>

            <ul className="flex flex-col divide-y divide-outline-variant">
              <li className="py-gutter-md first:pt-0 flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  eco
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Tiết kiệm nhiên liệu đến 15%
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Công nghệ phun xăng điện tử EFI tự động điều chỉnh vòng tua theo tải sạc pin,
                    giảm hao xăng rõ rệt.
                  </p>
                </div>
              </li>

              <li className="py-gutter-md flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  power_settings_new
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Khởi động một chạm thông minh
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Đề điện một nút bấm nhẹ nhàng, không tốn sức giật nổ, tích hợp bảo vệ quá tải
                    và cảnh báo thiếu nhớt.
                  </p>
                </div>
              </li>

              <li className="py-gutter-md last:pb-0 flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-headline-md text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  flight_takeoff
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Tương thích chuẩn DJI Agras T40 / T50
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Cổng sạc DC công suất cao 9kW sạc đầy pin DB1560 chỉ trong 9–12 phút, kèm đầu ra
                    AC 220V tiện dụng.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Action Photo on Rice Field */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-outline-variant">
              <SafeImage
                src={IMAGES.fieldApplication}
                alt="Kỹ thuật viên nông nghiệp đang sạc pin máy bay phun thuốc DJI Agras ngoài đồng lúa"
                fallbackTitle="Vận hành thực tế tại cánh đồng mẫu lớn Đồng Tháp"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-1">
              <span className="font-label text-label-md text-on-surface">
                Vận hành thực tế tại cánh đồng mẫu lớn Đồng Tháp
              </span>
              <span className="font-mono text-mono-md text-primary tabular-nums">
                ~47 bình xăng/lần đổ 30L
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Simple Buying Process (Airy 4-step horizontal flow) */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section">
          <div className="max-w-2xl mb-gutter-xl flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Quy Trình Đặt Mua &amp; Bàn Giao Nhanh
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Đơn giản, minh bạch, hỗ trợ kiểm tra và chạy thử máy trực tiếp trước khi thanh toán
              đủ.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <div className="border-t-2 border-primary pt-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-md text-primary tabular-nums">01</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  tune
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface pt-1">
                Chọn công suất phù hợp
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Kỹ sư tư vấn đúng dòng máy theo model drone T25, T40, T50 hoặc nhu cầu bơm tưới.
              </p>
            </div>

            <div className="border-t-2 border-primary pt-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-md text-primary tabular-nums">02</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  shopping_bag
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface pt-1">Đặt hàng nhanh</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Xác nhận đơn trực tuyến hoặc qua Hotline/Zalo chỉ trong 2 phút, giữ máy tại kho gần
                nhất.
              </p>
            </div>

            <div className="border-t-2 border-primary pt-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-md text-primary tabular-nums">03</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  qr_code_2
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface pt-1">
                Thanh toán QR / Đặt cọc
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Chuyển khoản VietQR công ty hoặc đặt cọc linh hoạt, xuất hóa đơn điện tử VAT đầy đủ.
              </p>
            </div>

            <div className="border-t-2 border-primary pt-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-md text-primary tabular-nums">04</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                  handyman
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface pt-1">
                Giao tận nơi &amp; chạy thử
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Giao máy tận vườn, hướng dẫn châm nhớt, vận hành và sạc thử pin trực tiếp cùng khách
                hàng.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
