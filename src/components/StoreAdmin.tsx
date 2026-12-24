/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Store, Product, Category, Order, CustomerProfile, Reward, Coupon, OrderStatus } from '../types';
import { 
  Store as StoreIcon, Utensils, ClipboardList, ChefHat, Users, Gift, 
  Settings, DollarSign, ArrowLeft, Plus, Check, Trash2, Edit, Eye, Clock, 
  TrendingUp, Search, ExternalLink, ShieldCheck, CheckCircle2
} from 'lucide-react';

interface StoreAdminProps {
  store: Store;
  products: Product[];
  categories: Category[];
  orders: Order[];
  customers: CustomerProfile[];
  rewards: Reward[];
  coupons: Coupon[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdatePaymentStatus: (orderId: string, paymentStatus: Order['paymentStatus']) => void;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onToggleProductAvailability: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateStoreSettings: (updatedStore: Partial<Store>) => void;
  onViewPublicStore: () => void;
  onBackToHome: () => void;
}

export const StoreAdmin: React.FC<StoreAdminProps> = ({
  store,
  products,
  categories,
  orders,
  customers,
  rewards,
  coupons,
  onUpdateOrderStatus,
  onUpdatePaymentStatus,
  onAddProduct,
  onToggleProductAvailability,
  onDeleteProduct,
  onUpdateStoreSettings,
  onViewPublicStore,
  onBackToHome
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'kds' | 'catalog' | 'crm' | 'loyalty' | 'settings'>('orders');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  
  // New Product Modal
  const [showNewProductModal, setShowNewProductModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCatId, setNewProdCatId] = useState(categories[0]?.id || '');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80');

  const storeProducts = products.filter(p => p.storeId === store.id);
  const storeCategories = categories.filter(c => c.storeId === store.id);
  const storeOrders = orders.filter(o => o.storeId === store.id);
  const storeCustomers = customers.filter(c => c.storeId === store.id);
  const storeRewards = rewards.filter(r => r.storeId === store.id);
  const storeCoupons = coupons.filter(c => c.storeId === store.id);

  const filteredOrders = storeOrders.filter(o => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;
    onAddProduct({
      storeId: store.id,
      categoryId: newProdCatId || storeCategories[0]?.id || 'cat_default',
      name: newProdName,
      description: newProdDesc || 'Delicioso plato preparado con ingredientes frescos.',
      price: parseFloat(newProdPrice) || 1000,
      imageUrl: newProdImg,
      available: true
    });
    setShowNewProductModal(false);
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDesc('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToHome}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Volver al inicio"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <img src={store.logoUrl} alt="" className="w-12 h-12 rounded-xl object-cover border border-slate-700" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white">{store.name}</h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                  Activo
                </span>
              </div>
              <span className="text-xs text-rose-400 font-mono">n-food.ar/{store.slug}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onViewPublicStore}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold flex items-center gap-2 transition"
          >
            <ExternalLink className="w-4 h-4" /> Ver Tienda Pública
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-slate-900/50 border-b border-slate-800 px-6 flex overflow-x-auto gap-8">
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-4 font-semibold text-sm transition border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'orders' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <ClipboardList className="w-4 h-4" /> Centro de Pedidos ({storeOrders.length})
        </button>
        <button
          onClick={() => setActiveTab('kds')}
          className={`py-4 font-semibold text-sm transition border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'kds' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <ChefHat className="w-4 h-4" /> Pantalla de Cocina (KDS)
        </button>
        <button
          onClick={() => setActiveTab('catalog')}
          className={`py-4 font-semibold text-sm transition border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'catalog' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Utensils className="w-4 h-4" /> Catálogo ({storeProducts.length})
        </button>
        <button
          onClick={() => setActiveTab('crm')}
          className={`py-4 font-semibold text-sm transition border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'crm' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Users className="w-4 h-4" /> Clientes & CRM ({storeCustomers.length})
        </button>
        <button
          onClick={() => setActiveTab('loyalty')}
          className={`py-4 font-semibold text-sm transition border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'loyalty' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Gift className="w-4 h-4" /> Fidelización & Puntos
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`py-4 font-semibold text-sm transition border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'settings' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Settings className="w-4 h-4" /> Configuración & Pagos
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-white">Gestión de Pedidos en Tiempo Real</h2>
              <div className="flex items-center gap-2 flex-wrap">
                {['all', 'pending', 'preparing', 'ready', 'delivered'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setOrderFilter(status)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${orderFilter === status ? 'bg-rose-600 text-white shadow' : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'}`}
                  >
                    {status === 'all' ? 'Todos' : status}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOrders.map(order => (
                <div key={order.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-bold text-rose-400">#{order.orderNumber}</span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${
                        order.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        order.status === 'preparing' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                        order.status === 'ready' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="font-semibold text-white text-base">{order.customerName}</div>
                      <div className="text-xs text-slate-400">{order.customerPhone}</div>
                      <div className="text-xs text-slate-400 mt-1">📍 {order.deliveryType === 'delivery' ? order.deliveryAddress : 'Retiro por el local'}</div>
                    </div>

                    <div className="border-t border-slate-800 pt-4 space-y-2 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-slate-300">{item.quantity}x {item.productName}</span>
                          <span className="font-mono text-slate-200">${item.totalPrice.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-sm font-bold text-white mb-4">
                      <span>Total ({order.paymentMethod === 'transfer' ? 'Transferencia' : 'Efectivo'}):</span>
                      <span className="text-rose-400 text-base">${order.total.toLocaleString()}</span>
                    </div>

                    {order.paymentMethod === 'transfer' && (
                      <div className="mb-4 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                        <span className="text-amber-400 font-semibold block mb-1">Estado de Pago: {order.paymentStatus}</span>
                        <button
                          onClick={() => onUpdatePaymentStatus(order.id, 'verified')}
                          className="w-full mt-2 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 hover:bg-emerald-500/20 transition"
                        >
                          Verificar Transferencia Bancaria
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'preparing')}
                        className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition shadow"
                      >
                        Aceptar y Preparar
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition shadow"
                      >
                        Marcar Listo
                      </button>
                    )}
                    {order.status === 'ready' && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'delivered')}
                        className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition shadow"
                      >
                        Finalizar / Entregado
                      </button>
                    )}
                    {order.status === 'delivered' && (
                      <div className="w-full text-center py-2 text-xs text-emerald-400 font-semibold">
                        Pedido Completado
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: KDS KITCHEN */}
        {activeTab === 'kds' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <ChefHat className="text-amber-500" /> Pantalla de Cocina (KDS)
              </h2>
              <span className="text-xs text-slate-400">Optimizado para tablets y pantallas en cocina</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {storeOrders.filter(o => o.status === 'preparing' || o.status === 'pending').map(order => (
                <div key={order.id} className="bg-slate-900 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-black text-amber-400">#{order.orderNumber}</span>
                    <span className="text-xs bg-slate-950 px-3 py-1 rounded-full text-slate-300 font-semibold">
                      {order.deliveryType.toUpperCase()}
                    </span>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl space-y-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start text-base">
                        <span className="text-white font-bold">{item.quantity}x {item.productName}</span>
                      </div>
                    ))}
                    {order.notes && (
                      <div className="pt-2 border-t border-slate-800 text-xs text-amber-300">
                        Nota: "{order.notes}"
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                    className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base transition shadow-lg"
                  >
                    Marcar Plato Preparado
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CATALOG */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Catálogo de Productos y Platos</h2>
              <button
                onClick={() => setShowNewProductModal(true)}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm flex items-center gap-2 shadow transition"
              >
                <Plus className="w-4 h-4" /> Nuevo Producto
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase bg-slate-950/50">
                    <th className="p-4">Producto</th>
                    <th className="p-4">Categoría</th>
                    <th className="p-4">Precio</th>
                    <th className="p-4">Disponibilidad</th>
                    <th className="p-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {storeProducts.map(product => (
                    <tr key={product.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-4 font-semibold text-white flex items-center gap-3">
                        <img src={product.imageUrl} alt="" className="w-12 h-12 rounded-xl object-cover border border-slate-700" />
                        <div>
                          <div>{product.name}</div>
                          <div className="text-xs text-slate-400 line-clamp-1">{product.description}</div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-300">
                        {storeCategories.find(c => c.id === product.categoryId)?.name || 'General'}
                      </td>
                      <td className="p-4 font-mono font-bold text-rose-400">
                        ${product.price.toLocaleString()}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => onToggleProductAvailability(product.id)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${product.available ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}
                        >
                          {product.available ? 'Disponible' : 'Agotado'}
                        </button>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onDeleteProduct(product.id)}
                          className="p-2 rounded-lg bg-slate-800 hover:bg-rose-600/20 text-slate-400 hover:text-rose-400 transition"
                          title="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: CRM */}
        {activeTab === 'crm' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Base de Clientes (CRM Exclusivo)</h2>
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase bg-slate-950/50">
                    <th className="p-4">Cliente</th>
                    <th className="p-4">Contacto</th>
                    <th className="p-4">Nivel Fidelidad</th>
                    <th className="p-4">Puntos</th>
                    <th className="p-4">Pedidos Realizados</th>
                    <th className="p-4 text-right">Total Gastado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {storeCustomers.map(cust => (
                    <tr key={cust.uid} className="hover:bg-slate-800/40 transition">
                      <td className="p-4 font-semibold text-white">{cust.name}</td>
                      <td className="p-4 text-slate-300">{cust.phone} • {cust.email}</td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {cust.tier}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-emerald-400 font-bold">{cust.points} pts</td>
                      <td className="p-4 text-slate-300">{cust.orderCount} pedidos</td>
                      <td className="p-4 text-right font-mono font-bold text-rose-400">${cust.totalSpent.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: LOYALTY */}
        {activeTab === 'loyalty' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Programa de Fidelización y Recompensas</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-white">Recompensas Activas</h3>
                {storeRewards.map(rew => (
                  <div key={rew.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">{rew.name}</div>
                      <div className="text-xs text-slate-400">{rew.description}</div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      {rew.pointsCost} pts
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-white">Cupones de Descuento</h3>
                {storeCoupons.map(coup => (
                  <div key={coup.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <code className="text-sm font-bold text-amber-400 bg-slate-900 px-2.5 py-1 rounded">{coup.code}</code>
                      <div className="text-xs text-slate-400 mt-1">{coup.discountValue}% de descuento</div>
                    </div>
                    <span className="text-xs text-emerald-400 font-semibold">{coup.usesCount} usos</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS & BANK INFO */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <h2 className="text-xl font-bold text-white">Configuración y Datos Bancarios para Transferencias</h2>
            <p className="text-slate-400 text-sm">
              Estos datos se mostrarán a tus clientes al confirmar un pedido por transferencia bancaria.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Alias de CBU / CVU</label>
                <input
                  type="text"
                  value={store.bankInfo.alias}
                  onChange={(e) => onUpdateStoreSettings({ bankInfo: { ...store.bankInfo, alias: e.target.value } })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Número de CBU</label>
                <input
                  type="text"
                  value={store.bankInfo.cbu}
                  onChange={(e) => onUpdateStoreSettings({ bankInfo: { ...store.bankInfo, cbu: e.target.value } })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Titular de la Cuenta</label>
                <input
                  type="text"
                  value={store.bankInfo.holderName}
                  onChange={(e) => onUpdateStoreSettings({ bankInfo: { ...store.bankInfo, holderName: e.target.value } })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Banco o Billetera Virtual</label>
                <input
                  type="text"
                  value={store.bankInfo.bankName}
                  onChange={(e) => onUpdateStoreSettings({ bankInfo: { ...store.bankInfo, bankName: e.target.value } })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* New Product Modal */}
      {showNewProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Agregar Nuevo Producto</h3>

            <form onSubmit={handleCreateProductSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Nombre del Plato / Producto</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Empanada de Pollo al Verdeo"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Categoría</label>
                <select
                  value={newProdCatId}
                  onChange={(e) => setNewProdCatId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                >
                  {storeCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Precio ($ ARS)</label>
                <input
                  type="number"
                  required
                  placeholder="2500"
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">URL de Imagen</label>
                <input
                  type="url"
                  value={newProdImg}
                  onChange={(e) => setNewProdImg(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Descripción</label>
                <textarea
                  rows={2}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewProductModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold shadow"
                >
                  Crear Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
