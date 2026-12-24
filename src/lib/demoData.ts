import { Store, Product, Category, Order, CustomerProfile, Reward, Coupon, MasterSubscription } from '../types';

export const INITIAL_STORES: Store[] = [
  {
    id: 'store_1',
    slug: 'lodelea',
    name: "Lo de Lea — Cocina Casera",
    category: 'Rotisería',
    description: "Auténtica comida casera argentina, empanadas cortadas a cuchillo, guisos y milanesas XL.",
    address: "Av. Corrientes 4520, CABA",
    phone: "+54 11 4567-8900",
    whatsapp: "5491145678900",
    email: "lodelea@nfood.ar",
    logoUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80",
    coverUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    primaryColor: "#E11D48", // Rose 600
    secondaryColor: "#1E293B",
    ownerId: "owner_lea",
    ownerEmail: "lea@nfood.ar",
    status: 'active',
    planId: 'pro',
    planExpiry: '2027-12-31',
    bankInfo: {
      alias: "LODELEA.MERCADOPAGO",
      cbu: "0000003100012345678901",
      holderName: "Leandro Benitez",
      bankName: "Mercado Pago",
      instructions: "Transferí y enviá el comprobante por WhatsApp con tu número de pedido."
    },
    acceptsCash: true,
    acceptsTransfer: true,
    deliveryEnabled: true,
    pickupEnabled: true,
    deliveryFee: 1500,
    freeDeliveryThreshold: 15000,
    hours: [
      { day: 'Lunes a Domingo', open: '11:30', close: '23:30', active: true }
    ],
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'store_2',
    slug: 'pizzanapoli',
    name: "Pizza Napoli Artesanal",
    category: 'Pizzería',
    description: "Pizzas de masa madre fermentada 48hs al horno de barro con fior di latte y albahaca fresca.",
    address: "Scalabrini Ortiz 1200, Palermo, CABA",
    phone: "+54 11 7890-1234",
    whatsapp: "5491178901234",
    email: "napoli@nfood.ar",
    logoUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80",
    coverUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    primaryColor: "#D97706", // Amber 600
    secondaryColor: "#0F172A",
    ownerId: "owner_napoli",
    ownerEmail: "napoli@nfood.ar",
    status: 'active',
    planId: 'enterprise',
    planExpiry: '2027-12-31',
    bankInfo: {
      alias: "PIZZA.NAPOLI.AR",
      cbu: "0000003100098765432109",
      holderName: "Napoli SRL",
      bankName: "Banco Galicia",
      instructions: "Indicá tu número de pedido en el concepto de la transferencia."
    },
    acceptsCash: true,
    acceptsTransfer: true,
    deliveryEnabled: true,
    pickupEnabled: true,
    deliveryFee: 2000,
    freeDeliveryThreshold: 20000,
    hours: [
      { day: 'Martes a Domingo', open: '19:00', close: '00:00', active: true }
    ],
    createdAt: '2025-01-05T00:00:00Z'
  },
  {
    id: 'store_3',
    slug: 'burgerhouse',
    name: "Burger House Smash Club",
    category: 'Hamburguesería',
    description: "Las mejores smash burgers de CABA con doble cheddar, bacon ahumado y pan brioche de papa.",
    address: "Honduras 5500, Palermo Hollywood",
    phone: "+54 11 3322-5544",
    whatsapp: "5491133225544",
    email: "burger@nfood.ar",
    logoUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80",
    coverUrl: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1200&q=80",
    primaryColor: "#2563EB", // Blue 600
    secondaryColor: "#09090B",
    ownerId: "owner_burger",
    ownerEmail: "burger@nfood.ar",
    status: 'active',
    planId: 'pro',
    planExpiry: '2027-12-31',
    bankInfo: {
      alias: "BURGER.HOUSE.MP",
      cbu: "0000003100055544433322",
      holderName: "Burger House Arg",
      bankName: "Brubank",
      instructions: "Transferí el total y envianos el comprobante."
    },
    acceptsCash: true,
    acceptsTransfer: true,
    deliveryEnabled: true,
    pickupEnabled: true,
    deliveryFee: 1800,
    freeDeliveryThreshold: 18000,
    hours: [
      { day: 'Lunes a Domingo', open: '12:00', close: '01:00', active: true }
    ],
    createdAt: '2025-01-10T00:00:00Z'
  }
];

export const INITIAL_CATEGORIES: Category[] = [
  // Lo de Lea
  { id: 'cat_lea_1', storeId: 'store_1', name: 'Empanadas', description: 'Cortadas a cuchillo y horno de barro', order: 1 },
  { id: 'cat_lea_2', storeId: 'store_1', name: 'Platos Principales', description: 'Minutos y minutas caseras', order: 2 },
  { id: 'cat_lea_3', storeId: 'store_1', name: 'Bebidas', description: 'Gaseosas y cervezas artesanales', order: 3 },
  
  // Pizza Napoli
  { id: 'cat_nap_1', storeId: 'store_2', name: 'Pizzas Napolitanas', description: 'Masa madre 48hs', order: 1 },
  { id: 'cat_nap_2', storeId: 'store_2', name: 'Entradas', description: 'Focaccias y fainá', order: 2 },
  { id: 'cat_nap_3', storeId: 'store_2', name: 'Bebidas & Vinos', description: 'Vinos de autor y birras', order: 3 },

  // Burger House
  { id: 'cat_bur_1', storeId: 'store_3', name: 'Smash Burgers', description: 'Doble y triple carne de pastura', order: 1 },
  { id: 'cat_bur_2', storeId: 'store_3', name: 'Papas & Acompañamientos', description: 'Papas cheddar y bacon', order: 2 },
  { id: 'cat_bur_3', storeId: 'store_3', name: 'Milkshakes & Drinks', description: 'Batidos artesanales', order: 3 }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Lo de Lea
  {
    id: 'prod_lea_1',
    storeId: 'store_1',
    categoryId: 'cat_lea_1',
    name: 'Empanada Salteña de Carne',
    description: 'Carne cortada a cuchillo, papa, verdeo, huevo duro y pimentón ahumado.',
    price: 1800,
    promoPrice: 1600,
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    available: true,
    isFeatured: true,
    tags: ['Más vendido', 'Artesanal']
  },
  {
    id: 'prod_lea_2',
    storeId: 'store_1',
    categoryId: 'cat_lea_1',
    name: 'Empanada de Jamón y Queso',
    description: 'Mozzarella fundida, jamón cocido natural y toque de orégano.',
    price: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80',
    available: true
  },
  {
    id: 'prod_lea_3',
    storeId: 'store_1',
    categoryId: 'cat_lea_2',
    name: 'Milanesa Napolitana XL con Papas Fritas',
    description: 'Gigante milanesa de peceto con salsa de tomate pomodoro, jamón, mozzarella y rodajas de tomate.',
    price: 9800,
    imageUrl: 'https://images.unsplash.com/photo-1626500147573-ac563604f7b6?auto=format&fit=crop&w=600&q=80',
    available: true,
    isFeatured: true,
    variantGroups: [
      {
        id: 'vg_lea_milanesa',
        name: 'Tipo de carne',
        required: true,
        options: [
          { name: 'Carne Vacuna (Peceto)', priceExtra: 0 },
          { name: 'Pechuga de Pollo', priceExtra: -500 }
        ]
      }
    ],
    extras: [
      { id: 'ext_huevo', name: 'Huevo Frito a Caballo', price: 1000 },
      { id: 'ext_cheddar', name: 'Cheddar fundido extra', price: 1500 }
    ],
    tags: ['Recomendado']
  },

  // Pizza Napoli
  {
    id: 'prod_nap_1',
    storeId: 'store_2',
    categoryId: 'cat_nap_1',
    name: 'Pizza Margherita DOC',
    description: 'Salsa de tomate San Marzano, mozzarella fior di latte, albahaca fresca y aceite de oliva virgen extra.',
    price: 12500,
    imageUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80',
    available: true,
    isFeatured: true,
    tags: ['Clásico Italiano', 'Vegetariana']
  },
  {
    id: 'prod_nap_2',
    storeId: 'store_2',
    categoryId: 'cat_nap_1',
    name: 'Pizza Diavola Piccante',
    description: 'Mozzarella fior di latte, spianata calabra piccante, aceite de oliva especiado y albahaca.',
    price: 14200,
    promoPrice: 13500,
    imageUrl: 'https://images.unsplash.com/photo-1595750051138-12c8227b9c4e?auto=format&fit=crop&w=600&q=80',
    available: true,
    isFeatured: true,
    tags: ['Picante']
  },

  // Burger House
  {
    id: 'prod_bur_1',
    storeId: 'store_3',
    categoryId: 'cat_bur_1',
    name: 'Bacon Double Smash',
    description: 'Doble medallón de carne 100g, doble cheddar fundido, bacon ahumado crujiente y salsa secreta en pan brioche tostado.',
    price: 8900,
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80',
    available: true,
    isFeatured: true,
    extras: [
      { id: 'ext_triple', name: 'Medallón extra de carne', price: 2200 },
      { id: 'ext_bacon_extra', name: 'Doble bacon', price: 1200 }
    ],
    tags: ['Estrella', 'Smash']
  },
  {
    id: 'prod_bur_2',
    storeId: 'store_3',
    categoryId: 'cat_bur_2',
    name: 'Papas Rústicas Cheddar & Bacon',
    description: 'Papas bastón doradas con abundante cheddar fundido y panceta crocante.',
    price: 5400,
    imageUrl: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80',
    available: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_101',
    orderNumber: 101,
    storeId: 'store_1',
    customerName: 'Martín Gomez',
    customerPhone: '+54 11 9876-5432',
    deliveryType: 'delivery',
    deliveryAddress: 'Av. Santa Fe 2340, 4to B',
    items: [
      { productId: 'prod_lea_3', productName: 'Milanesa Napolitana XL con Papas Fritas', unitPrice: 9800, quantity: 1, totalPrice: 9800 }
    ],
    subtotal: 9800,
    discount: 0,
    deliveryFee: 1500,
    total: 11300,
    paymentMethod: 'transfer',
    paymentStatus: 'transfer_reported',
    status: 'preparing',
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    estimatedMinutes: 35,
    pointsEarned: 98
  },
  {
    id: 'ord_102',
    orderNumber: 102,
    storeId: 'store_1',
    customerName: 'Lucía Perez',
    customerPhone: '+54 11 5544-3322',
    deliveryType: 'pickup',
    items: [
      { productId: 'prod_lea_1', productName: 'Empanada Salteña de Carne', unitPrice: 1800, quantity: 3, totalPrice: 5400 }
    ],
    subtotal: 5400,
    discount: 0,
    deliveryFee: 0,
    total: 5400,
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    estimatedMinutes: 20,
    pointsEarned: 54
  }
];

export const INITIAL_CUSTOMERS: CustomerProfile[] = [
  {
    uid: 'cust_1',
    storeId: 'store_1',
    name: 'Martín Gomez',
    email: 'martin@gmail.com',
    phone: '+54 11 9876-5432',
    addresses: [{ label: 'Casa', address: 'Av. Santa Fe 2340, 4to B' }],
    points: 350,
    tier: 'Plata',
    totalSpent: 28500,
    orderCount: 4,
    createdAt: '2025-01-10T00:00:00Z'
  }
];

export const INITIAL_REWARDS: Reward[] = [
  {
    id: 'rew_1',
    storeId: 'store_1',
    name: 'Empanada Gratis a Elección',
    description: 'Canjeá 1 empanada de carne o jamón y queso de regalo.',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=300&q=80',
    pointsCost: 200,
    active: true
  },
  {
    id: 'rew_2',
    storeId: 'store_1',
    name: 'Bebida 500ml sin cargo',
    description: 'Gaseosa o agua saborizada de medio litro.',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80',
    pointsCost: 150,
    active: true
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'coup_1',
    storeId: 'store_1',
    code: 'BIENVENIDA10',
    discountType: 'percentage',
    discountValue: 10,
    minPurchase: 5000,
    usesCount: 12,
    active: true
  }
];

export const INITIAL_SUBSCRIPTIONS: MasterSubscription[] = [
  {
    id: 'sub_1',
    storeId: 'store_1',
    storeName: 'Lo de Lea — Cocina Casera',
    ownerEmail: 'lea@nfood.ar',
    planId: 'pro',
    status: 'active',
    expiresAt: '2027-12-31',
    lastPaymentDate: '2025-01-01'
  },
  {
    id: 'sub_2',
    storeId: 'store_2',
    storeName: 'Pizza Napoli Artesanal',
    ownerEmail: 'napoli@nfood.ar',
    planId: 'enterprise',
    status: 'active',
    expiresAt: '2027-12-31',
    lastPaymentDate: '2025-01-05'
  },
  {
    id: 'sub_3',
    storeId: 'store_3',
    storeName: 'Burger House Smash Club',
    ownerEmail: 'burger@nfood.ar',
    planId: 'pro',
    status: 'active',
    expiresAt: '2027-12-31',
    lastPaymentDate: '2025-01-10'
  }
];

// Helper to get/set localstorage with initialization
export function getStoredData<T>(key: string, initialValue: T): T {
  try {
    const item = localStorage.getItem(`nfood_${key}`);
    return item ? JSON.parse(item) : initialValue;
  } catch (e) {
    console.error(e);
    return initialValue;
  }
}

export function setStoredData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`nfood_${key}`, JSON.stringify(value));
  } catch (e) {
    console.error(e);
  }
}
