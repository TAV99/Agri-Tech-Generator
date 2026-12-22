import { FormEvent, useRef, useState } from 'react';
import { BRANCHES, COMPANY_INFO } from '../data/catalog';
import { ContactInquiry, PageRoute } from '../types';

interface ContactPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSubmitInquiry: (inquiry: ContactInquiry) => void;
}

export function ContactPage({ onNavigate, onSubmitInquiry }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('buy-d12000iep');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [selectedBranchId, setSelectedBranchId] = useState(BRANCHES[0].id);
  const [mapZoom, setMapZoom] = useState(1);

  const successRef = useRef<HTMLDivElement>(null);
  const selectedBranch = BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    const record: ContactInquiry = {
      id: `INQ-${Date.now()}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      inquiryType,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };
    onSubmitInquiry(record);
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    window.setTimeout(() => {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 30);
  };

  return (
    <main id="top" className="flex-1">
      {/* 1. Page Header Banner */}
      <section className="bg-surface-alt border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-12 lg:py-16 flex flex-col gap-gutter-md">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                home
              </span>
              <span>Trang chủ</span>
            </button>
            <span className="font-label text-label-md text-on-surface-variant" aria-hidden="true">
              /
            </span>
            <span className="font-label text-label-md text-primary">Liên hệ</span>
          </nav>

          {/* Headline & Subtitle */}
          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Liên Hệ Tư Vấn Kỹ Thuật &amp; Báo Giá
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Đội ngũ kỹ sư nông nghiệp hỗ trợ 24/7 — từ tư vấn chọn công suất máy phát điện đến
              bảo hành tận nơi.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quick Contact Cards (4-column row) */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          <a
            href={`tel:${COMPANY_INFO.hotlineRaw}`}
            className="h-full bg-surface hover:bg-surface-alt border border-outline-variant hover:border-primary hover:-translate-y-0.5 hover:shadow-sm rounded p-gutter-lg flex flex-col gap-gutter-xs transition-all duration-state-change ease-state-change group"
          >
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                call
              </span>
              <h2 className="font-title text-title-md text-on-surface">Hotline Kinh Doanh</h2>
            </div>
            <p className="font-headline text-headline-md text-primary tabular-nums group-hover:underline pt-1">
              {COMPANY_INFO.hotline}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Báo giá máy lẻ, hợp tác xã &amp; đại lý
            </p>
          </a>

          <a
            href={`tel:${COMPANY_INFO.techHotlineRaw}`}
            className="h-full bg-surface hover:bg-surface-alt border border-outline-variant hover:border-primary hover:-translate-y-0.5 hover:shadow-sm rounded p-gutter-lg flex flex-col gap-gutter-xs transition-all duration-state-change ease-state-change group"
          >
            <div className="flex items-center gap-2 text-zalo-blue">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                video_call
              </span>
              <h2 className="font-title text-title-md text-on-surface">Hỗ Trợ Kỹ Thuật 24/7</h2>
            </div>
            <p className="font-headline text-headline-md text-primary tabular-nums group-hover:underline pt-1">
              {COMPANY_INFO.techHotline}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant text-balance">
              Zalo hỗ trợ video call ngoài đồng ruộng
            </p>
          </a>

          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="h-full bg-surface hover:bg-surface-alt border border-outline-variant hover:border-primary hover:-translate-y-0.5 hover:shadow-sm rounded p-gutter-lg flex flex-col gap-gutter-xs transition-all duration-state-change ease-state-change group"
          >
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                mail
              </span>
              <h2 className="font-title text-title-md text-on-surface">Email Báo Giá Dự Án</h2>
            </div>
            <p className="font-title text-label-lg text-primary group-hover:underline pt-1.5 whitespace-nowrap overflow-hidden text-ellipsis">
              {COMPANY_INFO.email}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant text-balance">
              Nhận báo giá VAT &amp; hợp đồng cung ứng
            </p>
          </a>

          <div className="h-full bg-surface border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                schedule
              </span>
              <h2 className="font-title text-title-md text-on-surface">Giờ Làm Việc</h2>
            </div>
            <p className="font-headline text-headline-md text-on-surface tabular-nums pt-1">
              {COMPANY_INFO.workingHours}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant text-balance">
              Thứ 2 – Chủ Nhật (Kể cả ngày lễ mùa vụ)
            </p>
          </div>
        </div>
      </section>

      {/* 3. Main 2-Column Content (50/50 Split) */}
      <section className="bg-surface-alt">
        <div className="max-w-[1280px] mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Inquiry Form Card */}
          <div
            id="inquiry-form"
            className="scroll-mt-24 lg:col-span-6 bg-surface border border-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">
                Gửi yêu cầu tư vấn / Báo giá
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Điền thông tin bên dưới, kỹ sư phụ trách khu vực sẽ liên hệ lại trong vòng 15 phút.
              </p>
            </div>

            {submitted && (
              <div
                ref={successRef}
                role="status"
                className="bg-primary-tint border border-primary rounded p-gutter-md flex items-start gap-gutter-sm"
              >
                <span
                  className="material-symbols-outlined material-symbols-filled text-title-lg text-primary shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-title text-title-md text-on-primary-tint">
                    Đã tiếp nhận yêu cầu tư vấn!
                  </p>
                  <p className="font-body text-body-sm text-on-primary-tint">
                    Kỹ thuật viên Cửu Long Agri sẽ gọi lại qua số điện thoại hoặc Zalo của bạn trong
                    ít phút.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-full-name" className="font-label text-label-md text-on-surface">
                    Họ và tên <span className="text-safety-orange-hover">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="full_name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-phone" className="font-label text-label-md text-on-surface">
                    Số điện thoại / Zalo <span className="text-safety-orange-hover">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0909 123 456"
                    className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface tabular-nums placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="font-label text-label-md text-on-surface">
                  Email (không bắt buộc)
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="an.nguyen@htxnongnghiep.vn"
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inquiry-type" className="font-label text-label-md text-on-surface">
                  Nhu cầu của bạn
                </label>
                <select
                  id="inquiry-type"
                  name="inquiry_type"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="buy-d12000iep">Mua máy phát điện DJI D12000iEP</option>
                  <option value="consult-drone">Tư vấn chọn máy cho drone nông nghiệp</option>
                  <option value="dealer-b2b">Đăng ký làm đại lý / Mua số lượng dự án</option>
                  <option value="maintenance">Đặt lịch bảo trì &amp; sửa chữa</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="inquiry-notes" className="font-label text-label-md text-on-surface">
                  Mô tả nhu cầu hoặc dòng máy bay nông nghiệp đang sử dụng
                </label>
                <textarea
                  id="inquiry-notes"
                  name="notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ví dụ: Đang vận hành 2 máy bay DJI Agras T40 tại Đồng Tháp, cần tư vấn máy phát điện sạc nhanh và báo giá giao tận vườn..."
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  send
                </span>
                <span>GỬI YÊU CẦU TƯ VẤN NGAY</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 font-body text-body-sm text-on-surface-variant text-center">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  lock
                </span>
                <span>
                  Thông tin được bảo mật. Hỗ trợ xuất hóa đơn VAT cho công ty &amp; Hợp tác xã.
                </span>
              </p>
            </form>
          </div>

          {/* Right Column: Location & Map Card + Branch List */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            {/* Interactive Map Preview Card */}
            <div className="bg-surface border border-outline-variant rounded overflow-hidden flex flex-col">
              <div className="relative h-[340px] bg-surface-alt overflow-hidden">
                <div
                  className="w-full h-full transition-transform duration-200 ease-out origin-center"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <svg
                    className="w-full h-full object-cover"
                    viewBox="0 0 600 340"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Bản đồ vị trí Kho và Showroom Cửu Long Agri"
                  >
                    <rect width="600" height="340" fill="#EDF2EE" />
                    <rect x="24" y="20" width="120" height="72" rx="4" fill="#E2E8E4" />
                    <rect x="164" y="20" width="130" height="72" rx="4" fill="#DCE9DF" />
                    <rect x="316" y="20" width="140" height="72" rx="4" fill="#E2E8E4" />
                    <rect x="476" y="20" width="100" height="72" rx="4" fill="#DCE9DF" />
                    <rect x="24" y="114" width="120" height="92" rx="4" fill="#E2E8E4" />
                    <rect x="164" y="114" width="130" height="92" rx="4" fill="#D4E8DA" />
                    <rect x="316" y="114" width="140" height="92" rx="4" fill="#E2E8E4" />
                    <rect x="476" y="114" width="100" height="92" rx="4" fill="#E2E8E4" />
                    <rect x="24" y="226" width="180" height="90" rx="4" fill="#DCE9DF" />
                    <rect x="224" y="226" width="160" height="90" rx="4" fill="#E2E8E4" />
                    <rect x="404" y="226" width="172" height="90" rx="4" fill="#DCE9DF" />
                    <line x1="154" y1="0" x2="154" y2="340" stroke="#FFFFFF" strokeWidth="8" />
                    <line x1="305" y1="0" x2="305" y2="340" stroke="#FFFFFF" strokeWidth="8" />
                    <line x1="466" y1="0" x2="466" y2="340" stroke="#FFFFFF" strokeWidth="8" />
                    <line x1="0" y1="103" x2="600" y2="103" stroke="#FFFFFF" strokeWidth="8" />
                    <line x1="0" y1="216" x2="600" y2="216" stroke="#FFFFFF" strokeWidth="10" />
                    <path d="M 0 165 L 600 142" stroke="#F8D57E" strokeWidth="12" />
                    <path
                      d="M 0 165 L 600 142"
                      stroke="#E5B94C"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <rect x="58" y="150" width="118" height="20" rx="4" fill="#157A3C" />
                    <text
                      x="117"
                      y="164"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Be Vietnam Pro, sans-serif"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {selectedBranch.roadLabel}
                    </text>
                    <rect
                      x="348"
                      y="170"
                      width="132"
                      height="22"
                      rx="4"
                      fill="#FFFFFF"
                      stroke="#CBD5E1"
                    />
                    <text
                      x="414"
                      y="185"
                      textAnchor="middle"
                      fill="#1E242B"
                      fontFamily="Be Vietnam Pro, sans-serif"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Đ. Tân Tạo - Chợ Đệm
                    </text>
                  </svg>
                </div>

                {/* Top-Right Map Zoom Controls */}
                <div className="absolute top-3 right-3 flex flex-col bg-surface border border-outline-variant rounded overflow-hidden shadow-sm">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                    aria-label="Phóng to bản đồ"
                    className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-alt border-b border-outline-variant cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                    aria-label="Thu nhỏ bản đồ"
                    className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-alt cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      remove
                    </span>
                  </button>
                </div>

                {/* Custom Green Map Pin */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-200 pointer-events-none"
                  style={{ left: selectedBranch.pinX, top: selectedBranch.pinY }}
                >
                  <div className="px-2.5 py-1 rounded bg-primary text-on-primary font-label text-label-sm shadow-sm mb-1 whitespace-nowrap">
                    {selectedBranch.id === 'hcm'
                      ? 'Cửu Long Agri — Kho chính'
                      : selectedBranch.name.split('(')[0].trim()}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary border-2 border-surface shadow-md flex items-center justify-center">
                    <span
                      className="material-symbols-outlined material-symbols-filled text-headline-md"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                  </div>
                </div>

                {/* Floating Info Card */}
                <div className="absolute bottom-3 left-3 right-3 bg-surface border border-outline-variant rounded p-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <p className="font-title text-title-md text-on-surface leading-snug text-pretty">
                      {selectedBranch.shortTitle}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {selectedBranch.address}
                    </p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      selectedBranch.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-primary hover:bg-primary-dark text-on-primary font-label text-label-sm shrink-0 whitespace-nowrap transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                      directions
                    </span>
                    <span>Chỉ đường Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Compact Branch & Warranty Station List */}
            <div className="bg-surface border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                <h2 className="font-title text-title-lg text-on-surface">
                  Hệ thống trạm kỹ thuật &amp; kho hàng
                </h2>
                <span className="px-2.5 py-1 rounded-full bg-primary-tint text-on-primary-tint font-label text-label-sm">
                  3 khu vực
                </span>
              </div>

              <div className="flex flex-col divide-y divide-outline-variant">
                {BRANCHES.map((branch) => {
                  const isActive = branch.id === selectedBranchId;
                  return (
                    <div
                      key={branch.id}
                      onClick={() => setSelectedBranchId(branch.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedBranchId(branch.id);
                        }
                      }}
                      className={`py-3 first:pt-2 last:pb-2 px-2 -mx-2 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm cursor-pointer transition-colors ${
                        isActive ? 'bg-primary-tint/50' : 'hover:bg-surface-alt'
                      }`}
                    >
                      <div className="flex items-start gap-gutter-sm">
                        <span
                          className="material-symbols-outlined text-title-lg text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          {branch.icon}
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <p className="font-title text-title-md text-on-surface">{branch.name}</p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {branch.address}
                          </p>
                        </div>
                      </div>
                      <a
                        href={`tel:${branch.phoneRaw}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-primary tabular-nums hover:underline shrink-0"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          call
                        </span>
                        <span>{branch.phone}</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
