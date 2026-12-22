import { useEffect, useState } from 'react';
import { PRODUCTS, formatVND, getProductById } from './data/catalog';
import { CartItem, ContactInquiry, OrderRecord, PageRoute } from './types';
import { Header } from './components/Header';
import { CheckoutHeader } from './components/CheckoutHeader';
import { Footer, MinimalCheckoutFooter } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { VietQrPage } from './pages/VietQrPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'cuulongagri_cart_v1';
const ORDER_STORAGE_KEY = 'cuulongagri_last_order_v1';
const INQUIRY_STORAGE_KEY = 'cuulongagri_inquiries_v1';

const DEFAULT_CART: CartItem[] = [{ productId: 'dji-d12000iep', quantity: 1 }];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('dji-d12000iep');
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage(CART_STORAGE_KEY, DEFAULT_CART));
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(() =>
    loadFromStorage<OrderRecord | null>(ORDER_STORAGE_KEY, null)
  );
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (activeOrder) {
        window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(activeOrder));
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [activeOrder]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2800);
  };

  const navigate = (nextPage: PageRoute, sectionId?: string) => {
    setPage(nextPage);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openProduct = (productId: string) => {
    setSelectedProductId(productId);
    navigate('product');
  };

  const handleBuyNow = (productId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { productId, quantity }];
    });
    const prod = getProductById(productId);
    showToast(`Đã thêm ${quantity} × ${prod.shortName} vào đơn hàng`);
    navigate('checkout');
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleSubmitOrder = (order: OrderRecord) => {
    setActiveOrder(order);
    navigate('vietqr');
  };

  const handleMarkOrderPaid = () => {
    setActiveOrder((prev) => (prev ? { ...prev, status: 'paid' } : prev));
    setCart([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitInquiry = (inquiry: ContactInquiry) => {
    const existing = loadFromStorage<ContactInquiry[]>(INQUIRY_STORAGE_KEY, []);
    try {
      window.localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify([inquiry, ...existing]));
    } catch {
      // Ignore storage quota issues
    }
    showToast('Đã gửi yêu cầu tư vấn thành công!');
  };

  const handleDownloadPriceList = () => {
    const header = 'Mã SKU,Tên sản phẩm,Công suất,Trọng lượng,Tương thích,Giá niêm yết\n';
    const rows = PRODUCTS.map(
      (p) =>
        `"${p.sku}","${p.shortName}","${p.powerLabel}","${p.weightLabel}","${p.compatibilityLabel}","${formatVND(
          p.price
        )}"`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Bang-gia-Cuu-Long-Agri-2026.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Đã tải bảng giá B2B Cửu Long Agri 2026');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const selectedProduct = getProductById(selectedProductId);
  const isCheckoutFlow = page === 'checkout' || page === 'vietqr';

  const fallbackOrder: OrderRecord = activeOrder ?? {
    orderCode: 'DH-2026-8842',
    transferCode: 'DH8842 0909123456',
    createdAt: new Date().toISOString(),
    items: [
      {
        productId: PRODUCTS[0].id,
        sku: PRODUCTS[0].sku,
        name: PRODUCTS[0].shortName,
        image: PRODUCTS[0].image,
        unitPrice: PRODUCTS[0].price,
        quantity: 1,
      },
    ],
    subtotal: PRODUCTS[0].price,
    discount: 0,
    totalAmount: PRODUCTS[0].price,
    payableNow: PRODUCTS[0].price,
    paymentMethod: 'vietqr',
    shipping: {
      fullName: 'Nguyễn Văn Hùng',
      phone: '0909 123 456',
      province: 'dong-thap',
      district: 'thap-muoi',
      ward: 'my-an',
      streetAddress: 'Thị trấn Mỹ An',
      orderNote: '',
      needVat: false,
      vatCompany: '',
      vatMst: '',
      paymentMethod: 'vietqr',
      promoCode: '',
    },
    addressDisplay: 'Thị trấn Mỹ An, Huyện Tháp Mười, Đồng Tháp',
    status: 'awaiting_payment',
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      {isCheckoutFlow ? (
        <CheckoutHeader
          mode={page === 'vietqr' ? 'vietqr' : 'checkout'}
          onNavigate={navigate}
          onBack={() => (page === 'vietqr' ? navigate('checkout') : navigate('product'))}
        />
      ) : (
        <Header
          currentPage={page}
          cartCount={cartCount}
          onNavigate={navigate}
          onOpenProduct={openProduct}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartDrawerOpen(true)}
        />
      )}

      {page === 'home' && (
        <HomePage
          onOpenProduct={openProduct}
          onBuyNow={handleBuyNow}
          onNavigate={navigate}
          onDownloadPriceList={handleDownloadPriceList}
        />
      )}

      {page === 'product' && (
        <ProductDetailPage
          product={selectedProduct}
          onBuyNow={handleBuyNow}
          onOpenProduct={openProduct}
          onNavigate={navigate}
        />
      )}

      {page === 'checkout' && (
        <CheckoutPage
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onSubmitOrder={handleSubmitOrder}
          onBackToCatalog={() => navigate('home', 'catalog')}
        />
      )}

      {page === 'vietqr' && (
        <VietQrPage
          order={fallbackOrder}
          onMarkPaid={handleMarkOrderPaid}
          onBackHome={() => navigate('home')}
          onGoContact={() => navigate('contact', 'inquiry-form')}
          onNotify={showToast}
        />
      )}

      {page === 'contact' && (
        <ContactPage onNavigate={navigate} onSubmitInquiry={handleSubmitInquiry} />
      )}

      {isCheckoutFlow ? (
        <MinimalCheckoutFooter />
      ) : (
        <>
          <Footer onNavigate={navigate} onOpenProduct={openProduct} />
          <FloatingActions onZaloClick={() => navigate('contact', 'inquiry-form')} />
        </>
      )}

      <CartDrawer
        isOpen={cartDrawerOpen}
        items={cart}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => navigate('checkout')}
        onOpenProduct={openProduct}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={openProduct}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 pointer-events-none animate-panel-enter bg-charcoal text-on-charcoal px-gutter-md py-3 rounded-lg shadow-lg flex items-center gap-gutter-sm border border-primary/40 max-w-[calc(100vw-96px)] sm:max-w-[440px]"
        >
          <span
            className="material-symbols-outlined material-symbols-filled text-primary text-title-md shrink-0"
            aria-hidden="true"
          >
            check_circle
          </span>
          <span className="font-label text-label-md truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}
