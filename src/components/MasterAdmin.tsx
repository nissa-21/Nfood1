/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Store, MasterSubscription, AuditLog } from '../types';
import { Shield, Store as StoreIcon, DollarSign, CheckCircle2, AlertTriangle, XCircle, Search, ArrowLeft, Lock, Plus, Settings } from 'lucide-react';

interface MasterAdminProps {
  stores: Store[];
  subscriptions: MasterSubscription[];
  auditLogs: AuditLog[];
  onUpdateStoreStatus: (storeId: string, status: Store['status']) => void;
  onUpdateSubscriptionExpiry: (subId: string, newExpiry: string, status: MasterSubscription['status']) => void;
  onBackToHome: () => void;
  onAddNewStore: (store: Partial<Store>) => void;
}

export const MasterAdmin: React.FC<MasterAdminProps> = ({
  stores,
  subscriptions,
  auditLogs,
  onUpdateStoreStatus,
  onUpdateSubscriptionExpiry,
  onBackToHome,
  onAddNewStore
}) => {
  const [activeTab, setActiveTab] = useState<'stores' | 'subscriptions' | 'audit'>('stores');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewStoreModal, setShowNewStoreModal] = useState(false);

  // New store form state
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newCategory, setNewCategory] = useState<Store['category']>('Restaurante');
  const [newOwnerEmail, setNewOwnerEmail] = useState('');

  const filteredStores = stores.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.ownerEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newSlug) return;
    const cleanSlug = newSlug.toLowerCase().replace(/[^a-z0-9]/g, '');
    onAddNewStore({
      name: newName,
      slug: cleanSlug,
      category: newCategory,
      ownerEmail: newOwnerEmail || 'dueno@nfood.ar',
      status: 'active',
      planId: 'pro',
      planExpiry: '2027-12-31',
      description: 'Establecimiento gastronómico registrado en N-FOOD.',
      address: 'Av. Corrientes 1000, CABA',
      phone: '+54 11 0000-0000',
      whatsapp: '5491100000000',
      email: newOwnerEmail || 'contacto@nfood.ar',
      logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
      coverUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      primaryColor: '#E11D48',
      secondaryColor: '#1E293B',
      bankInfo: { alias: 'NFOOD.PLATAFORMA', cbu: '0000003100000000000000', holderName: 'N-FOOD SRL', bankName: 'Mercado Pago', instructions: 'Transferí aquí' },
      acceptsCash: true,
      acceptsTransfer: true,
      deliveryEnabled: true,
      pickupEnabled: true,
      deliveryFee: 1500,
      hours: [{ day: 'Lunes a Domingo', open: '10:00', close: '24:00', active: true }]
    });
    setShowNewStoreModal(false);
    setNewName('');
    setNewSlug('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToHome}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Volver al inicio"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-rose-500" />
              <h1 className="text-xl font-bold text-white">Panel Maestro N-FOOD</h1>
            </div>
            <p className="text-xs text-slate-400">Administración general de la plataforma SaaS y comercios</p>
          </div>
        </div>

        <button
          onClick={() => setShowNewStoreModal(true)}
          className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-rose-600/20 transition"
        >
          <Plus className="w-4 h-4" /> Registrar Nuevo Comercio
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <span className="text-xs text-slate-400 font-medium">Comercios Registrados</span>
            <div className="text-3xl font-bold text-white mt-2">{stores.length}</div>
            <span className="text-xs text-emerald-400 mt-1 block">100% Activos en plan gratuito Spark</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <span className="text-xs text-slate-400 font-medium">Suscripciones Pro / Ent.</span>
            <div className="text-3xl font-bold text-white mt-2">{subscriptions.length}</div>
            <span className="text-xs text-slate-400 mt-1 block">Control manual de pagos</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <span className="text-xs text-slate-400 font-medium">Costo de Infraestructura</span>
            <div className="text-3xl font-bold text-emerald-400 mt-2">$0 ARS</div>
            <span className="text-xs text-slate-400 mt-1 block">Plan Spark de Firebase (Cero costo)</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <span className="text-xs text-slate-400 font-medium">Estado del Sistema</span>
            <div className="text-xl font-bold text-emerald-400 mt-2 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span> Óptimo
            </div>
            <span className="text-xs text-slate-400 mt-1 block">Sin pasarelas pagas externas</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 gap-6">
          <button
            onClick={() => setActiveTab('stores')}
            className={`pb-4 font-semibold text-sm transition border-b-2 ${activeTab === 'stores' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            Comercios Gastronómicos ({stores.length})
          </button>
          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`pb-4 font-semibold text-sm transition border-b-2 ${activeTab === 'subscriptions' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            Suscripciones y Pagos Manuales
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`pb-4 font-semibold text-sm transition border-b-2 ${activeTab === 'audit' ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            Registro de Auditoría ({auditLogs.length})
          </button>
        </div>

        {/* Tab 1: Stores */}
        {activeTab === 'stores' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Buscar comercio..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase bg-slate-950/50">
                    <th className="p-4">Establecimiento</th>
                    <th className="p-4">Rubro</th>
                    <th className="p-4">Enlace Público</th>
                    <th className="p-4">Propietario / Email</th>
                    <th className="p-4">Estado</th>
                    <th className="p-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {filteredStores.map(store => (
                    <tr key={store.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-4 font-semibold text-white flex items-center gap-3">
                        <img src={store.logoUrl} alt="" className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
                        <div>
                          <div>{store.name}</div>
                          <div className="text-xs text-slate-400">{store.phone}</div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-300">{store.category}</td>
                      <td className="p-4">
                        <code className="text-xs bg-slate-950 px-2 py-1 rounded text-rose-400 border border-slate-800">
                          n-food.ar/{store.slug}
                        </code>
                      </td>
                      <td className="p-4 text-slate-300">{store.ownerEmail}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${store.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                          {store.status === 'active' ? 'Activo' : 'Suspendido'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onUpdateStoreStatus(store.id, store.status === 'active' ? 'suspended' : 'active')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${store.status === 'active' ? 'bg-rose-500/10 text-rose-400 hover:bg-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'}`}
                        >
                          {store.status === 'active' ? 'Suspender' : 'Reactivar'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Subscriptions */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">Control Manual de Planes y Transferencias</h3>
              <p className="text-slate-400 text-sm mb-6">
                Como N-FOOD no utiliza pasarelas de pago automáticas, registra aquí la confirmación de transferencias bancarias enviadas por los comercios.
              </p>

              <div className="space-y-4">
                {subscriptions.map(sub => (
                  <div key={sub.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-white text-base">{sub.storeName}</div>
                      <div className="text-xs text-slate-400 mt-1">Plan: <span className="text-rose-400 font-bold uppercase">{sub.planId}</span> • Vencimiento: {sub.expiresAt}</div>
                      <div className="text-xs text-slate-500 mt-0.5">Propietario: {sub.ownerEmail}</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Al Día
                      </span>
                      <button
                        onClick={() => onUpdateSubscriptionExpiry(sub.id, '2028-12-31', 'active')}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition"
                      >
                        Extender 1 Año (+12 Meses)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Audit */}
        {activeTab === 'audit' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Registro de Auditoría de la Plataforma</h3>
            <div className="space-y-3">
              {auditLogs.map(log => (
                <div key={log.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between text-sm">
                  <div>
                    <span className="font-semibold text-rose-400">{log.action}</span>
                    <p className="text-slate-300 text-xs mt-1">{log.details}</p>
                  </div>
                  <div className="text-xs text-slate-500 text-right">
                    <div>{log.actorEmail}</div>
                    <div>{new Date(log.timestamp).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* New Store Modal */}
      {showNewStoreModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Registrar Nuevo Comercio en N-FOOD</h3>
              <button onClick={() => setShowNewStoreModal(false)} className="p-2 text-slate-400 hover:text-white">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStoreSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Nombre del Establecimiento</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Heladería Artesanal Fratello"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">URL / Slug (ej: fratello)</label>
                <input
                  type="text"
                  required
                  placeholder="fratello"
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Rubro</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as Store['category'])}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="Restaurante">Restaurante</option>
                  <option value="Pizzería">Pizzería</option>
                  <option value="Hamburguesería">Hamburguesería</option>
                  <option value="Rotisería">Rotisería</option>
                  <option value="Cafetería">Cafetería</option>
                  <option value="Heladería">Heladería</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email del Propietario</label>
                <input
                  type="email"
                  placeholder="dueno@comercio.ar"
                  value={newOwnerEmail}
                  onChange={(e) => setNewOwnerEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewStoreModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold shadow"
                >
                  Crear Establecimiento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
