export type PageRoute = 'home' | 'product' | 'checkout' | 'vietqr' | 'contact';

export type PaymentMethod = 'vietqr' | 'deposit20' | 'cod';

export interface ProductGalleryImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
  isMono?: boolean;
  highlight?: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  category: 'generator' | 'accessory';
  badge?: {
    text: string;
    variant: 'primary' | 'neutral';
  };
  price: number;
  originalPrice?: number;
  stockStatus: string;
  rating: number;
  reviewCount: number;
  powerLabel: string;
  weightLabel: string;
  compatibilityLabel: string;
  image: string;
  imageAlt: string;
  gallery: ProductGalleryImage[];
  highlights: string[];
  specs: ProductSpecRow[];
  descriptionTitle: string;
  descriptionBody: string;
  warrantyTitle: string;
  warrantyBody: string;
  isFeaturedOnHome?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ShippingFormData {
  fullName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  streetAddress: string;
  orderNote: string;
  needVat: boolean;
  vatCompany: string;
  vatMst: string;
  paymentMethod: PaymentMethod;
  promoCode: string;
}

export interface OrderRecord {
  orderCode: string;
  transferCode: string;
  createdAt: string;
  items: Array<{
    productId: string;
    sku: string;
    name: string;
    image: string;
    unitPrice: number;
    quantity: number;
  }>;
  subtotal: number;
  discount: number;
  totalAmount: number;
  payableNow: number;
  paymentMethod: PaymentMethod;
  shipping: ShippingFormData;
  addressDisplay: string;
  status: 'awaiting_payment' | 'confirmed_cod' | 'paid';
}

export interface ContactInquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  inquiryType: string;
  notes: string;
  createdAt: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  shortTitle: string;
  address: string;
  phone: string;
  phoneRaw: string;
  icon: 'warehouse' | 'build_circle';
  pinX: string;
  pinY: string;
  roadLabel: string;
}
