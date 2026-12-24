/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Store as StoreIcon, ShieldCheck, UtensilsCrossed, Zap, HeartHandshake, 
  TrendingUp, QrCode, Smartphone, ArrowRight, CheckCircle2, DollarSign, 
  Layers, Lock, ChefHat, Users, Sparkles, Globe, ChevronRight, HelpCircle, Phone, Menu, X
} from 'lucide-react';
import { Store } from '../types';

interface LandingPageProps {
  stores: Store[];
  onSelectStore: (slug: string) => void;
  onOpenAdmin: () => void;
  onOpenStoreOwnerLogin: () => void;
  onRegisterStore: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  stores,
  onSelectStore,
  onOpenAdmin,
  onOpenStoreOwnerLogin,
  onRegisterStore
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const faqs = [
    {
      q: "¿Es realmente 100% gratuito tener mi tienda en N-FOOD?",
      a: "Sí. N-FOOD opera sobre la infraestructura gratuita de Firebase (plan Spark) sin requerir servidores pagos, bases de datos comerciales ni abonos mensuales obligatorios en su versión inicial."
    },
    {
      q: "¿Cómo reciben los pagos de los pedidos?",
      a: "Los pagos son directos entre tu cliente y tu negocio. Configurás tu Alias, CBU o CVU para transferencias bancarias o aceptas pago en efectivo al entregar/retirar. N-FOOD no retiene comisiones por venta."
    },
    {
      q: "¿Mis clientes necesitan descargar una aplicación?",
      a: "No. Tus clientes ingresan directamente desde el navegador de su celular o computadora a tu enlace personalizado (ej: n-food.ar/lodelea) sin instalar nada."
    },
    {
      q: "¿Puedo personalizar mis colores y productos?",
      a: "¡Por supuesto! Tenés un panel exclusivo para cambiar tu logo, portada, colores, horarios, categorías, productos con variantes y programa de fidelización."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500 selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-600/20">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                N-FOOD
              </span>
              <span className="text-[10px] block uppercase tracking-widest text-rose-500 font-bold -mt-1">
                SaaS Gastronómico
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#demo" className="hover:text-white transition">Tiendas en Vivo</a>
            <a href="#beneficios" className="hover:text-white transition">Beneficios</a>
            <a href="#fidelizacion" className="hover:text-white transition">Fidelización</a>
            <a href="#planes" className="hover:text-white transition">Costo Cero</a>
            <a href="#faq" className="hover:text-white transition">Preguntas Frecuentes</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenStoreOwnerLogin}
              className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-xl transition"
            >
              Acceso Comercios
            </button>
            <button
              onClick={onRegisterStore}
              className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-sm"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-rose-600 to-amber-500 rounded-xl transition group-hover:opacity-90"></span>
              <span className="relative px-5 py-2.5 bg-slate-900 rounded-[11px] flex items-center gap-2 text-white transition group-hover:bg-opacity-0">
                Crear Mi Tienda Gratis <ArrowRight className="w-4 h-4" />
              </span>
            </button>
            <button
              onClick={onOpenAdmin}
              className="text-xs text-slate-500 hover:text-slate-300 px-2 py-1 border border-slate-800 rounded"
              title="Panel Maestro N-FOOD"
            >
              Admin N-Food
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 space-y-4">
            <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium">Tiendas en Vivo</a>
            <a href="#beneficios" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium">Beneficios</a>
            <a href="#fidelizacion" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium">Fidelización</a>
            <a href="#planes" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium">Costo Cero</a>
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenStoreOwnerLogin(); }}
                className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-200 font-medium"
              >
                Acceso Comercios
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onRegisterStore(); }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-semibold flex items-center justify-center gap-2"
              >
                Crear Mi Tienda Gratis <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
                className="text-xs text-slate-500 text-center py-2"
              >
                Panel Maestro N-Food
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4" /> Plataforma SaaS Gastronómica Profesional
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.1]">
              Tu negocio gastronómico, <br />
              <span className="bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                una nueva experiencia digital.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 leading-relaxed font-normal max-w-2xl mx-auto">
              Crea tu propia tienda online con dominio personalizado, gestiona pedidos en tiempo real, controla tu cocina (KDS) y fideliza a tus clientes con <span className="text-white font-semibold">costo operativo cero</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onRegisterStore}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold text-base shadow-xl shadow-rose-600/25 hover:shadow-rose-600/40 hover:scale-[1.02] active:scale-[0.98] transition flex items-center justify-center gap-3"
              >
                Crear Mi Tienda Ahora <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#demo"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-base hover:bg-slate-800 hover:text-white transition flex items-center justify-center gap-2"
              >
                Ver Tiendas en Vivo <StoreIcon className="w-5 h-5 text-rose-500" />
              </a>
            </div>

            <div className="pt-8 flex flex-wrap items-center justify-center gap-8 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Sin comisiones por venta</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Infraestructura gratuita (Spark)</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Listo para usar en 3 minutos</span>
            </div>
          </div>

          {/* Live Stores Showcase */}
          <div id="demo" className="mt-28 pt-10">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Explorá tiendas operando con N-FOOD</h2>
              <p className="text-slate-400 text-sm">Cada establecimiento cuenta con su propia tienda independiente, catálogo y programa de fidelización.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stores.map((store) => (
                <div 
                  key={store.id}
                  className="group bg-slate-900/80 backdrop-blur border border-slate-800/80 rounded-3xl overflow-hidden hover:border-rose-500/50 transition duration-300 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={store.coverUrl} 
                        alt={store.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur text-xs font-semibold text-rose-400 border border-slate-800">
                        {store.category}
                      </span>
                    </div>

                    <div className="p-6 relative">
                      <div className="absolute -top-12 left-6 w-16 h-16 rounded-2xl border-4 border-slate-900 overflow-hidden shadow-lg bg-slate-800">
                        <img src={store.logoUrl} alt="" className="w-full h-full object-cover" />
                      </div>

                      <div className="pt-4">
                        <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition">{store.name}</h3>
                        <p className="text-slate-400 text-sm mt-2 line-clamp-2">{store.description}</p>
                        
                        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                          <span>📍 {store.address}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onSelectStore(store.slug)}
                      className="w-full py-3 rounded-xl bg-slate-800 hover:bg-rose-600 text-white text-sm font-semibold transition flex items-center justify-center gap-2 group-hover:bg-rose-600 shadow"
                    >
                      Visitar Tienda Online <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-28 bg-slate-900/50 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Diseñado para potenciar cada área de tu gastronomía</h2>
            <p className="text-slate-400">Olvídate de las comisiones abusivas de los marketplaces. N-FOOD te da el control total de tus clientes y tus ventas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-6">
                <StoreIcon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Tienda Propia Exclusiva</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tus clientes compran en tu propia web (`n-food.ar/tutienda`). Sin competencia de otros locales ni comisiones por pedido.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6">
                <ChefHat className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Cocina Organizada (KDS)</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Panel de pedidos en tiempo real con vista Kanban y KDS para tablets en cocina. Adiós a los papelitos perdidos.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Fidelización Avanzada</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Sistema de puntos, niveles (Bronce, Plata, Oro, Platino), cupones de descuento y recompensas para que tus clientes vuelvan siempre.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-28 border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white mb-3">Preguntas Frecuentes</h2>
            <p className="text-slate-400 text-sm">Todo lo que necesitás saber sobre N-FOOD</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left font-semibold text-white flex items-center justify-between hover:bg-slate-800/50 transition"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${faqOpen === idx ? 'rotate-90' : ''}`} />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-slate-800 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white font-bold">N</div>
            <span className="text-lg font-bold text-white">N-FOOD</span>
            <span className="text-xs text-slate-500">© 2026 — Todos los derechos reservados</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <button onClick={onOpenAdmin} className="hover:text-white transition">Panel Maestro</button>
            <button onClick={onOpenStoreOwnerLogin} className="hover:text-white transition">Acceso Comercios</button>
            <a href="#faq" className="hover:text-white transition">Ayuda</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
