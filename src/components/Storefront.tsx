/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Store, Product, Category, Order, OrderItem } from '../types';
import { 
  ShoppingBag, Search, ArrowLeft, Plus, Minus, X, Check, Clock, MapPin, Phone, 
  MessageCircle, ShieldCheck, Award, ChevronRight, Copy, ExternalLink, User
} from 'lucide-react';

interface StorefrontProps {
  store: Store;
  products: Product[];
  categories: Category[];
  onBackToHome: () => void;
  onCreateOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => void;
  onOpenCustomerPortal: () => void;
}

export const Storefront: React.FC<StorefrontProps> = ({
  store,
  products,
  categories,
  onBackToHome,
  onCreateOrder,
  onOpenCustomerPortal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'transfer'>('transfer');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderCompleted, setOrderCompleted] = useState<Order | null>(null);
  const [copiedCbu, setCopiedCbu] = useState(false);

  const storeProducts = products.filter(p => p.storeId === store.id && p.available);
  const storeCategories = categories.filter(c => c.storeId === store.id);

  const filteredProducts = storeProducts.filter(p => {
    const matchesCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1, totalPrice: (item.quantity + 1) * item.unitPrice } : item);
      }
      return [...prev, {
        productId: product.id,
        productName: product.name,
        unitPrice: product.promoPrice || product.price,
        quantity: 1,
        totalPrice: product.promoPrice || product.price
      }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.productId === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return { ...item, quantity: newQty, totalPrice: newQty * item.unitPrice };
        }
        return item;
      }).filter(Boolean) as OrderItem[];
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const deliveryFeeAmt = deliveryType === 'delivery' ? store.deliveryFee : 0;
  const total = subtotal + deliveryFeeAmt;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || cart.length === 0) return;

    const newOrderData = {
      storeId: store.id,
      customerName,
      customerPhone,
      deliveryType,
      deliveryAddress: deliveryType === 'delivery' ? deliveryAddress : undefined,
      notes: orderNotes,
      items: cart,
      subtotal,
      discount: 0,
      deliveryFee: deliveryFeeAmt,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === 'transfer' ? 'transfer_reported' as const : 'pending' as const,
      estimatedMinutes: 35,
      pointsEarned: Math.floor(total / 100)
    };

    onCreateOrder(newOrderData);
    setOrderCompleted({
      ...newOrderData,
      id: 'ord_' + Math.floor(Math.random() * 10000),
      orderNumber: Math.floor(100 + Math.random() * 900),
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500 selection:text-white pb-24">
      {/* Store Header Cover */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img src={store.coverUrl} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        
        <div className="absolute top-4 left-4">
          <button
            onClick={onBackToHome}
            className="px-4 py-2 rounded-xl bg-slate-950/80 backdrop-blur text-white text-xs font-semibold border border-slate-800 hover:bg-slate-900 transition flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Volver a N-FOOD
          </button>
        </div>

        <div className="absolute top-4 right-4">
          <button
            onClick={onOpenCustomerPortal}
            className="px-4 py-2 rounded-xl bg-slate-950/80 backdrop-blur text-white text-xs font-semibold border border-slate-800 hover:bg-slate-900 transition flex items-center gap-2"
          >
            <User className="w-4 h-4 text-rose-500" /> Mi Cuenta & Puntos
          </button>
        </div>

        <div className="absolute bottom-6 left-4 sm:left-8 right-4 flex items-end gap-4">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-slate-950 overflow-hidden shadow-2xl bg-slate-900 shrink-0">
            <img src={store.logoUrl} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{store.name}</h1>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                Abierto Ahora
              </span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">{store.description}</p>
            <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-rose-500" /> {store.address}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-amber-500" /> 30-45 min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog View */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Search & Category Pills */}
        <div className="space-y-6 mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Buscar platos, empanadas, bebidas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 shadow-inner"
            />
          </div>

          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${selectedCategory === 'all' ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/25' : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'}`}
            >
              Todos los Platos
            </button>
            {storeCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${selectedCategory === cat.id ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/25' : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="bg-slate-900 border border-slate-800/80 rounded-3xl overflow-hidden hover:border-slate-700 transition duration-300 shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  {product.promoPrice && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold shadow">
                      OFERTA
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition">{product.name}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">{product.description}</p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">Precio</span>
                  <div className="text-lg font-mono font-bold text-white">
                    ${(product.promoPrice || product.price).toLocaleString()}
                  </div>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-rose-600/20 transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Trigger / Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-lg px-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold shadow-2xl flex items-center justify-between hover:scale-[1.02] transition"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-slate-950/30 flex items-center justify-center text-sm font-black">
                {cart.reduce((s, i) => s + i.quantity, 0)}
              </span>
              <span>Ver Pedido y Pagar</span>
            </div>
            <span className="font-mono text-lg">${total.toLocaleString()}</span>
          </button>
        </div>
      )}

      {/* Cart & Checkout Slide-Over Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-lg h-full flex flex-col justify-between overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-rose-500" />
                  <h2 className="text-xl font-bold text-white">Tu Pedido en {store.name}</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Tu carrito está vacío</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-3">
                    {cart.map(item => (
                      <div key={item.productId} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-white text-sm">{item.productName}</div>
                          <div className="text-xs font-mono text-rose-400 mt-1">${item.unitPrice.toLocaleString()} c/u</div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button onClick={() => updateCartQty(item.productId, -1)} className="p-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700">
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-sm text-white w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateCartQty(item.productId, 1)} className="p-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700">
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Form */}
                  <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-slate-800">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Datos de Entrega</h3>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setDeliveryType('delivery')}
                        className={`py-2.5 rounded-xl text-xs font-bold transition ${deliveryType === 'delivery' ? 'bg-rose-600 text-white shadow' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                      >
                        Delivery a Domicilio
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryType('pickup')}
                        className={`py-2.5 rounded-xl text-xs font-bold transition ${deliveryType === 'pickup' ? 'bg-rose-600 text-white shadow' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                      >
                        Retiro por el Local
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Nombre y Apellido</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Juan Perez"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Teléfono / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="Ej: 11 2345 6789"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    {deliveryType === 'delivery' && (
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Dirección de Entrega</label>
                        <input
                          type="text"
                          required
                          placeholder="Calle, número, piso/depto"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                        />
                      </div>
                    )}

                    <h3 className="text-sm font-bold text-white uppercase tracking-wider pt-2">Medio de Pago</h3>

                    <div className="grid grid-cols-2 gap-3">
                      {store.acceptsTransfer && (
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('transfer')}
                          className={`py-2.5 rounded-xl text-xs font-bold transition ${paymentMethod === 'transfer' ? 'bg-rose-600 text-white shadow' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                        >
                          Transferencia Bancaria
                        </button>
                      )}
                      {store.acceptsCash && (
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('cash')}
                          className={`py-2.5 rounded-xl text-xs font-bold transition ${paymentMethod === 'cash' ? 'bg-rose-600 text-white shadow' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                        >
                          Efectivo al Recibir
                        </button>
                      )}
                    </div>

                    {paymentMethod === 'transfer' && store.bankInfo && (
                      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
                        <div className="font-bold text-white mb-1">Datos para Transferencia:</div>
                        <div><span className="text-slate-400">Titular:</span> {store.bankInfo.holderName}</div>
                        <div><span className="text-slate-400">Banco:</span> {store.bankInfo.bankName}</div>
                        <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg mt-2">
                          <div>
                            <span className="text-slate-400 block text-[10px]">ALIAS</span>
                            <span className="font-mono font-bold text-rose-400">{store.bankInfo.alias}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(store.bankInfo.alias);
                              setCopiedCbu(true);
                              setTimeout(() => setCopiedCbu(false), 2000);
                            }}
                            className="px-2.5 py-1 rounded bg-slate-800 text-white text-[10px] font-semibold"
                          >
                            {copiedCbu ? '¡Copiado!' : 'Copiar Alias'}
                          </button>
                        </div>
                        <p className="text-slate-400 text-[11px] pt-1">{store.bankInfo.instructions}</p>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-6 border-t border-slate-800 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span className="font-mono">${subtotal.toLocaleString()}</span>
                  </div>
                  {deliveryType === 'delivery' && (
                    <div className="flex justify-between text-slate-400">
                      <span>Delivery</span>
                      <span className="font-mono">${deliveryFeeAmt.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
                    <span>Total a Pagar</span>
                    <span className="font-mono text-rose-400">${total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold text-base shadow-xl shadow-rose-600/30 hover:scale-[1.01] transition"
                >
                  Confirmar Pedido Ahora
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Order Success Confirmation Modal */}
      {orderCompleted && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">¡Pedido #{orderCompleted.orderNumber} Registrado!</h3>
              <p className="text-slate-400 text-sm mt-2">
                Tu pedido fue enviado correctamente a {store.name}. Acumulaste <span className="text-emerald-400 font-bold">+{orderCompleted.pointsEarned} puntos</span> de fidelización.
              </p>
            </div>

            {orderCompleted.paymentMethod === 'transfer' && (
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-left space-y-2">
                <span className="font-bold text-amber-400 block">Siguiente paso — Transferencia Bancaria:</span>
                <p className="text-slate-300">
                  Realizá la transferencia por <span className="font-mono font-bold text-white">${orderCompleted.total.toLocaleString()}</span> al alias <code className="text-rose-400">{store.bankInfo.alias}</code> y enviá el comprobante por WhatsApp al comercio.
                </p>
                <a
                  href={`https://wa.me/${store.whatsapp}?text=Hola!%20Acabo%20de%20realizar%20el%20pedido%20%23${orderCompleted.orderNumber}%20por%20%24${orderCompleted.total}.%20Adjunto%20comprobante.`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow"
                >
                  <MessageCircle className="w-4 h-4" /> Enviar Comprobante por WhatsApp
                </a>
              </div>
            )}

            <button
              onClick={() => setOrderCompleted(null)}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition"
            >
              Volver al Menú
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
