import { useState } from 'react';
import { COMPANY_INFO } from '../data/catalog';
import { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  cartCount: number;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenProduct: (productId: string) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export function Header({
  currentPage,
  cartCount,
  onNavigate,
  onOpenProduct,
  onOpenSearch,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-primary border-b-2 border-primary py-2 whitespace-nowrap shrink-0 cursor-pointer'
      : 'font-label text-label-lg text-on-surface hover:text-primary py-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer';

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      {/* 1. Top Utility Bar (Dark Green) */}
      <div className="bg-primary-dark text-on-primary-dark border-b border-primary">
        <div className="max-w-[1280px] mx-auto px-page-margin py-1.5 sm:py-2 flex items-center justify-between gap-gutter-sm sm:gap-gutter-md">
          <div className="flex items-center gap-gutter-lg min-w-0">
            <a
              href={`tel:${COMPANY_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-gutter-xs hover:underline whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span className="font-label text-label-sm sm:text-label-md tabular-nums">
                Hotline: {COMPANY_INFO.hotline}
              </span>
            </a>
            <span className="hidden md:inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                local_shipping
              </span>
              <span className="font-body text-body-sm">
                Giao hàng &amp; chuyển giao kỹ thuật toàn quốc
              </span>
            </span>
          </div>
          <div className="inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              verified_user
            </span>
            <span className="font-label text-label-sm sm:text-label-md">
              <span className="sm:hidden">BH chính hãng 12T</span>
              <span className="hidden sm:inline">Bảo hành chính hãng 12 tháng</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Sticky Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin h-16 sm:h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
          {/* Left Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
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
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </button>

          {/* Center Navigation Links */}
          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={navLinkClass(currentPage === 'home')}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProduct('dji-d12000iep');
              }}
              className={navLinkClass(currentPage === 'product')}
            >
              Máy phát điện nông nghiệp
            </button>
            <button
              type="button"
              onClick={() =>
                currentPage === 'product'
                  ? handleNavClick('product', 'related')
                  : handleNavClick('home', 'catalog')
              }
              className={navLinkClass(false)}
            >
              Phụ kiện &amp; Pin
            </button>
            <button
              type="button"
              onClick={() =>
                currentPage === 'product'
                  ? handleNavClick('product', 'details')
                  : handleNavClick('home', 'why-us')
              }
              className={navLinkClass(false)}
            >
              Hướng dẫn kỹ thuật
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={navLinkClass(currentPage === 'contact')}
            >
              Liên hệ
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Tìm kiếm sản phẩm"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-alt hover:bg-primary-tint text-on-surface hover:text-primary border border-outline-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface-alt hover:bg-primary-tint text-on-surface hover:text-primary border border-outline-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_cart
              </span>
              {cartCount > 0 && (
                <span
                  role="status"
                  aria-hidden="true"
                  className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-safety-orange text-on-safety-orange font-label text-label-sm tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact', 'inquiry-form')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-orange whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                support_agent
              </span>
              <span>Tư vấn ngay</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-alt hover:bg-primary-tint text-on-surface border border-outline-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu di động"
            className="lg:hidden border-t border-outline-variant bg-surface px-page-margin py-gutter-md flex flex-col gap-gutter-xs"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`text-left py-2.5 px-3 rounded font-label text-label-lg cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-primary-tint text-primary'
                  : 'text-on-surface hover:bg-surface-alt'
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProduct('dji-d12000iep');
              }}
              className={`text-left py-2.5 px-3 rounded font-label text-label-lg cursor-pointer ${
                currentPage === 'product'
                  ? 'bg-primary-tint text-primary'
                  : 'text-on-surface hover:bg-surface-alt'
              }`}
            >
              Máy phát điện nông nghiệp
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'catalog')}
              className="text-left py-2.5 px-3 rounded font-label text-label-lg text-on-surface hover:bg-surface-alt cursor-pointer"
            >
              Phụ kiện &amp; Pin
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'why-us')}
              className="text-left py-2.5 px-3 rounded font-label text-label-lg text-on-surface hover:bg-surface-alt cursor-pointer"
            >
              Hướng dẫn kỹ thuật
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`text-left py-2.5 px-3 rounded font-label text-label-lg cursor-pointer ${
                currentPage === 'contact'
                  ? 'bg-primary-tint text-primary'
                  : 'text-on-surface hover:bg-surface-alt'
              }`}
            >
              Liên hệ
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact', 'inquiry-form')}
              className="mt-2 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange font-label text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                support_agent
              </span>
              <span>Tư vấn ngay</span>
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
