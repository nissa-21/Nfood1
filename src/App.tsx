/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Store, Product, Category, Order, CustomerProfile, Reward, Coupon, MasterSubscription, AuditLog, OrderStatus } from './types';
import { 
  INITIAL_STORES, INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_ORDERS, 
  INITIAL_CUSTOMERS, INITIAL_REWARDS, INITIAL_COUPONS, INITIAL_SUBSCRIPTIONS,
  getStoredData, setStoredData
} from './lib/demoData';

import { LandingPage } from './components/LandingPage';
import { MasterAdmin } from './components/MasterAdmin';
import { StoreAdmin } from './components/StoreAdmin';
import { Storefront } from './components/Storefront';
import { CustomerPortal } from './components/CustomerPortal';
import { ArrowLeft, Store as StoreIcon, Shield } from 'lucide-react';

export default function App() {
  const [stores, setStores] = useState<Store[]>(() => getStoredData('stores', INITIAL_STORES));
  const [categories, setCategories] = useState<Category[]>(() => getStoredData('categories', INITIAL_CATEGORIES));
  const [products, setProducts] = useState<Product[]>(() => getStoredData('products', INITIAL_PRODUCTS));
  const [orders, setOrders] = useState<Order[]>(() => getStoredData('orders', INITIAL_ORDERS));
  const [customers, setCustomers] = useState<CustomerProfile[]>(() => getStoredData('customers', INITIAL_CUSTOMERS));
  const [rewards, setRewards] = useState<Reward[]>(() => getStoredData('rewards', INITIAL_REWARDS));
  const [coupons, setCoupons] = useState<Coupon[]>(() => getStoredData('coupons', INITIAL_COUPONS));
  const [subscriptions, setSubscriptions] = useState<MasterSubscription[]>(() => getStoredData('subscriptions', INITIAL_SUBSCRIPTIONS));
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => getStoredData('auditLogs', [
    { id: 'aud_1', actorEmail: 'admin@nfood.ar', action: 'INIT', details: 'Inicialización del sistema SaaS N-FOOD', timestamp: new Date().toISOString() }
  ]));

  // Navigation state
  const [currentView, setCurrentView] = useState<'landing' | 'master_admin' | 'store_admin' | 'storefront' | 'customer_portal' | 'register_store' | 'owner_login'>('landing');
  const [selectedSlug, setSelectedSlug] = useState<string>('lodelea');

  // Sync with localStorage
  useEffect(() => { setStoredData('stores', stores); }, [stores]);
  useEffect(() => { setStoredData('categories', categories); }, [categories]);
  useEffect(() => { setStoredData('products', products); }, [products]);
  useEffect(() => { setStoredData('orders', orders); }, [orders]);
  useEffect(() => { setStoredData('customers', customers); }, [customers]);
  useEffect(() => { setStoredData('rewards', rewards); }, [rewards]);
  useEffect(() => { setStoredData('coupons', coupons); }, [coupons]);
  useEffect(() => { setStoredData('subscriptions', subscriptions); }, [subscriptions]);
  useEffect(() => { setStoredData('auditLogs', auditLogs); }, [auditLogs]);

  const currentStore = stores.find(s => s.slug === selectedSlug) || stores[0];

  const logAudit = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: 'aud_' + Date.now(),
      actorEmail: 'admin@nfood.ar',
      action,
      details,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleAddNewStore = (storeData: Partial<Store>) => {
    const newId = 'store_' + (stores.length + 1);
    const newStore: Store = {
      id: newId,
      slug: storeData.slug || 'comercio',
      name: storeData.name || 'Nuevo Comercio',
      category: storeData.category || 'Restaurante',
      description: storeData.description || '',
      address: storeData.address || 'CABA',
      phone: storeData.phone || '+54 11 0000-0000',
      whatsapp: storeData.whatsapp || '5491100000000',
      email: storeData.email || 'contacto@nfood.ar',
      logoUrl: storeData.logoUrl || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
      coverUrl: storeData.coverUrl || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      primaryColor: '#E11D48',
      secondaryColor: '#1E293B',
      ownerId: 'owner_' + newId,
      ownerEmail: storeData.ownerEmail || 'dueno@nfood.ar',
      status: 'active',
      planId: 'pro',
      planExpiry: '2027-12-31',
      bankInfo: { alias: 'NFOOD.ALIAS', cbu: '0000003100000000000000', holderName: 'Comercio', bankName: 'Mercado Pago', instructions: 'Transferir y enviar comprobante' },
      acceptsCash: true,
      acceptsTransfer: true,
      deliveryEnabled: true,
      pickupEnabled: true,
      deliveryFee: 1500,
      hours: [{ day: 'Lunes a Domingo', open: '10:00', close: '24:00', active: true }],
      createdAt: new Date().toISOString()
    };

    setStores(prev => [...prev, newStore]);
    setSubscriptions(prev => [...prev, {
      id: 'sub_' + newId,
      storeId: newId,
      storeName: newStore.name,
      ownerEmail: newStore.ownerEmail,
      planId: 'pro',
      status: 'active',
      expiresAt: '2027-12-31'
    }]);

    logAudit('CREATE_STORE', `Creado el establecimiento ${newStore.name} (${newStore.slug})`);
  };

  return (
    <div>
      {currentView === 'landing' && (
        <LandingPage
          stores={stores}
          onSelectStore={(slug) => { setSelectedSlug(slug); setCurrentView('storefront'); }}
          onOpenAdmin={() => setCurrentView('master_admin')}
          onOpenStoreOwnerLogin={() => { setSelectedSlug(stores[0].slug); setCurrentView('store_admin'); }}
          onRegisterStore={() => setCurrentView('register_store')}
        />
      )}

      {currentView === 'master_admin' && (
        <MasterAdmin
          stores={stores}
          subscriptions={subscriptions}
          auditLogs={auditLogs}
          onUpdateStoreStatus={(storeId, status) => {
            setStores(prev => prev.map(s => s.id === storeId ? { ...s, status } : s));
            logAudit('UPDATE_STORE_STATUS', `Comercio ${storeId} cambiado a estado: ${status}`);
          }}
          onUpdateSubscriptionExpiry={(subId, newExpiry, status) => {
            setSubscriptions(prev => prev.map(sub => sub.id === subId ? { ...sub, expiresAt: newExpiry, status } : sub));
            logAudit('UPDATE_SUBSCRIPTION', `Suscripción ${subId} extendida hasta ${newExpiry}`);
          }}
          onBackToHome={() => setCurrentView('landing')}
          onAddNewStore={handleAddNewStore}
        />
      )}

      {currentView === 'store_admin' && (
        <StoreAdmin
          store={currentStore}
          products={products}
          categories={categories}
          orders={orders}
          customers={customers}
          rewards={rewards}
          coupons={coupons}
          onUpdateOrderStatus={(orderId, status) => {
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
          }}
          onUpdatePaymentStatus={(orderId, paymentStatus) => {
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, paymentStatus } : o));
          }}
          onAddProduct={(prodData) => {
            const newProd: Product = { ...prodData, id: 'prod_' + Date.now() };
            setProducts(prev => [newProd, ...prev]);
          }}
          onToggleProductAvailability={(productId) => {
            setProducts(prev => prev.map(p => p.id === productId ? { ...p, available: !p.available } : p));
          }}
          onDeleteProduct={(productId) => {
            setProducts(prev => prev.filter(p => p.id !== productId));
          }}
          onUpdateStoreSettings={(updatedStore) => {
            setStores(prev => prev.map(s => s.id === currentStore.id ? { ...s, ...updatedStore } : s));
          }}
          onViewPublicStore={() => setCurrentView('storefront')}
          onBackToHome={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'storefront' && (
        <Storefront
          store={currentStore}
          products={products}
          categories={categories}
          onBackToHome={() => setCurrentView('landing')}
          onCreateOrder={(orderData) => {
            const newOrder: Order = {
              ...orderData,
              id: 'ord_' + Date.now(),
              orderNumber: Math.floor(100 + Math.random() * 900),
              status: 'pending',
              createdAt: new Date().toISOString()
            };
            setOrders(prev => [newOrder, ...prev]);
          }}
          onOpenCustomerPortal={() => setCurrentView('customer_portal')}
        />
      )}

      {currentView === 'customer_portal' && (
        <CustomerPortal
          store={currentStore}
          customer={customers[0]}
          rewards={rewards}
          orders={orders}
          onBackToStore={() => setCurrentView('storefront')}
        />
      )}

      {currentView === 'register_store' && (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl">
            <button onClick={() => setCurrentView('landing')} className="text-xs text-slate-400 flex items-center gap-1 hover:text-white">
              <ArrowLeft className="w-4 h-4" /> Volver
            </button>
            <h2 className="text-2xl font-bold text-white">Crear Tienda en N-FOOD</h2>
            <p className="text-slate-400 text-sm">Registrá tu establecimiento gastronómico y comienza a vender online sin costo operativo.</p>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleAddNewStore({
                name: formData.get('name') as string,
                slug: (formData.get('slug') as string).toLowerCase().replace(/[^a-z0-9]/g, ''),
                category: formData.get('category') as Store['category'],
                ownerEmail: formData.get('email') as string
              });
              alert('¡Establecimiento creado con éxito!');
              setCurrentView('store_admin');
            }} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Nombre del Local</label>
                <input type="text" name="name" required placeholder="Ej: Pizzería Don Pepe" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Enlace Personalizado (slug)</label>
                <input type="text" name="slug" required placeholder="donpepe" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Rubro</label>
                <select name="category" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white">
                  <option value="Restaurante">Restaurante</option>
                  <option value="Pizzería">Pizzería</option>
                  <option value="Hamburguesería">Hamburguesería</option>
                  <option value="Rotisería">Rotisería</option>
                  <option value="Cafetería">Cafetería</option>
                  <option value="Heladería">Heladería</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email del Propietario</label>
                <input type="email" name="email" required placeholder="propietario@email.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white" />
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold shadow-lg">
                Registrar Mi Tienda Gratis
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
