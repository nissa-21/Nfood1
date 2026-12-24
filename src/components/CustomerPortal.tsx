/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Store, CustomerProfile, Reward, Order } from '../types';
import { User, Award, Gift, ShoppingBag, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

interface CustomerPortalProps {
  store: Store;
  customer: CustomerProfile;
  rewards: Reward[];
  orders: Order[];
  onBackToStore: () => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({
  store,
  customer,
  rewards,
  orders,
  onBackToStore
}) => {
  const storeOrders = orders.filter(o => o.storeId === store.id);
  const storeRewards = rewards.filter(r => r.storeId === store.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-24">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToStore}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Volver a la tienda"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">Mi Cuenta & Club de Fidelidad</h1>
            <p className="text-xs text-slate-400">{store.name}</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Loyalty Card Banner */}
        <div className="bg-gradient-to-tr from-rose-900/40 via-slate-900 to-amber-900/40 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Award className="w-48 h-48 text-white" />
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
                  Nivel {customer.tier}
                </span>
                <span className="text-xs text-slate-400">Cliente Exclusivo</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white">{customer.name}</h2>
              <p className="text-slate-400 text-sm mt-1">{customer.email} • {customer.phone}</p>
            </div>

            <div className="bg-slate-950/80 backdrop-blur border border-slate-800 rounded-2xl p-6 text-center shrink-0">
              <span className="text-xs text-slate-400 block mb-1">Tus Puntos Acumulados</span>
              <div className="text-4xl font-black text-emerald-400 font-mono">{customer.points}</div>
              <span className="text-[10px] text-slate-500 mt-1 block">Canjeables por premios y descuentos</span>
            </div>
          </div>
        </div>

        {/* Rewards Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-rose-500" /> Recompensas Disponibles para Canje
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {storeRewards.map(rew => (
              <div key={rew.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
                      {rew.pointsCost} Puntos
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">{rew.name}</h4>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">{rew.description}</p>
                </div>

                <div className="pt-6">
                  <button
                    disabled={customer.points < rew.pointsCost}
                    className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm transition ${customer.points >= rew.pointsCost ? 'bg-rose-600 hover:bg-rose-500 text-white shadow' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
                  >
                    {customer.points >= rew.pointsCost ? 'Canjear Recompensa' : 'Puntos Insuficientes'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order History */}
        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" /> Tus Pedidos en este Comercio
          </h3>

          <div className="space-y-3">
            {storeOrders.map(order => (
              <div key={order.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-white">Pedido #{order.orderNumber}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold uppercase">
                      {order.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} productos
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono font-bold text-rose-400 text-base">${order.total.toLocaleString()}</span>
                  <div className="text-xs text-emerald-400 font-medium">+{order.pointsEarned} pts ganados</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
