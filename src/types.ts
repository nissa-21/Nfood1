export type Role = 'master_admin' | 'store_owner' | 'store_admin' | 'cashier' | 'kitchen' | 'delivery' | 'customer';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  phone?: string;
  role: Role;
  storeId?: string; // If store staff/owner
  createdAt: string;
}

export interface StoreBankInfo {
  alias: string;
  cbu: string;
  holderName: string;
  bankName: string;
  instructions: string;
}

export interface StoreHours {
  day: string; // 'Lunes', etc.
  open: string; // '10:00'
  close: string; // '23:30'
  active: boolean;
}

export interface Store {
  id: string;
  slug: string; // e.g. 'lodelea', 'pizzanapoli', 'burgerhouse'
  name: string;
  category: 'Restaurante' | 'Pizzería' | 'Hamburguesería' | 'Rotisería' | 'Cafetería' | 'Heladería' | 'Otro';
  description: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  logoUrl: string;
  coverUrl: string;
  primaryColor: string; // hex
  secondaryColor: string;
  ownerId: string;
  ownerEmail: string;
  status: 'active' | 'trial' | 'suspended' | 'pending_payment';
  planId: string;
  planExpiry: string;
  bankInfo: StoreBankInfo;
  acceptsCash: boolean;
  acceptsTransfer: boolean;
  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  deliveryFee: number;
  freeDeliveryThreshold?: number;
  hours: StoreHours[];
  createdAt: string;
}

export interface ProductVariantOption {
  name: string;
  priceExtra: number;
}

export interface ProductVariantGroup {
  id: string;
  name: string; // e.g. "Tamaño", "Masa", "Punto de cocción"
  required: boolean;
  minSelect?: number;
  maxSelect?: number;
  options: ProductVariantOption[];
}

export interface ProductExtra {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  storeId: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  promoPrice?: number;
  imageUrl: string;
  available: boolean;
  isFeatured?: boolean;
  variantGroups?: ProductVariantGroup[];
  extras?: ProductExtra[];
  tags?: string[];
}

export interface Category {
  id: string;
  storeId: string;
  name: string;
  description?: string;
  order: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  selectedVariants?: { groupName: string; optionName: string; priceExtra: number }[];
  selectedExtras?: { name: string; price: number }[];
  notes?: string;
  totalPrice: number;
}

export type OrderStatus = 'pending' | 'accepted' | 'preparing' | 'ready' | 'on_the_way' | 'delivered' | 'rejected' | 'cancelled';
export type PaymentStatus = 'pending' | 'transfer_reported' | 'verified' | 'rejected' | 'cash_on_delivery';

export interface Order {
  id: string;
  orderNumber: number;
  storeId: string;
  customerUid?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryType: 'delivery' | 'pickup';
  deliveryAddress?: string;
  deliveryFloor?: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'cash' | 'transfer';
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  createdAt: string;
  estimatedMinutes?: number;
  assignedDriver?: string;
  pointsEarned?: number;
  couponUsed?: string;
}

export interface CustomerProfile {
  uid: string;
  storeId: string;
  name: string;
  email: string;
  phone: string;
  addresses: { label: string; address: string }[];
  points: number;
  tier: 'Bronce' | 'Plata' | 'Oro' | 'Platino';
  totalSpent: number;
  orderCount: number;
  birthday?: string;
  createdAt: string;
}

export interface PointMovement {
  id: string;
  storeId: string;
  customerUid: string;
  type: 'earned' | 'redeemed' | 'adjusted';
  amount: number;
  reason: string;
  orderId?: string;
  createdAt: string;
}

export interface Reward {
  id: string;
  storeId: string;
  name: string;
  description: string;
  imageUrl: string;
  pointsCost: number;
  active: boolean;
  stock?: number;
}

export interface Coupon {
  id: string;
  storeId: string;
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_shipping';
  discountValue: number;
  minPurchase?: number;
  maxUses?: number;
  usesCount: number;
  active: boolean;
  expiresAt?: string;
}

export interface TierConfig {
  name: 'Bronce' | 'Plata' | 'Oro' | 'Platino';
  minPoints: number;
  pointsMultiplier: number;
  discountPercent: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceARS: number;
  maxStores: number;
  features: string[];
  recommended?: boolean;
}

export interface MasterSubscription {
  id: string;
  storeId: string;
  storeName: string;
  ownerEmail: string;
  planId: string;
  status: 'active' | 'trial' | 'pending_payment' | 'suspended' | 'cancelled';
  expiresAt: string;
  lastPaymentDate?: string;
  lastPaymentReceiptUrl?: string;
}

export interface AuditLog {
  id: string;
  actorEmail: string;
  action: string;
  details: string;
  timestamp: string;
}
