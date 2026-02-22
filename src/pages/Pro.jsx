import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Pro() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col antialiased selection:bg-primary selection:text-background-dark">
      {/* Top Navigation */}
      <header className="flex items-center justify-between p-4 z-20 relative">
        <Link to="/" className="flex items-center justify-center size-10 rounded-full bg-black/20 text-white backdrop-blur-sm hover:bg-black/40 transition-colors">
          <span className="material-symbols-outlined !text-[24px]">close</span>
        </Link>
        <button className="text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors">
          Restaurer
        </button>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto relative pb-32">
        {/* Hero Image Area */}
        <div className="absolute top-0 left-0 w-full h-[45vh] z-0 overflow-hidden">
          {/* Background Image */}
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDqv-rUaRgOI8aEj7ysgbp_Mf36GCO-UrogjZ5u2a6UKDOovyWv6ll9NmA7d4gXkK3m76u_ML1Q3ns-fnzVaR-3h4w8bWaaZ0z-iNhQKUhF8D-9AMISKbZSvhkTIECP0X3TF5FH9PTAZRhcDR5dnBW6GgLBUOsz1eZkZETLGyx7KDnC_1uU66_u-hErRAP_DiC4cAQDglg-RNpNBxvfSID8ZULdrDxCSF1lBKyq_6Bn9d_bQvvG8eYXkgmbTloY5kKw_9GC3y0eVQ')" }}></div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-background-dark/30 via-transparent to-background-dark"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 px-6 pt-[25vh] text-center">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 mb-4 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md">
            <span className="material-symbols-outlined text-primary !text-[18px]">verified</span>
            <span className="text-primary text-xs font-bold uppercase tracking-wider">PlantSOS Pro</span>
          </div>
          <h1 className="text-3xl font-bold leading-tight mb-3 text-white">
            Expertise botanique,<br/>
            <span className="text-primary">dans votre poche.</span>
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed max-w-[85%] mx-auto font-body">
            Rejoignez 2M+ de jardiniers. Sauvez vos plantes avec l'IA la plus avancée du marché.
          </p>
        </div>

        {/* Features Grid */}
        <div className="relative z-10 px-4 mt-8">
          <div className="grid gap-3">
            {/* Feature 1 */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-card-dark border border-white/5 backdrop-blur-sm">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary/10 shrink-0">
                <span className="material-symbols-outlined text-primary">psychiatry</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Diagnostics Illimités</h3>
                <p className="text-xs text-slate-400 font-body">Identifiez maladies et carences instantanément.</p>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-card-dark border border-white/5 backdrop-blur-sm">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary/10 shrink-0">
                <span className="material-symbols-outlined text-primary">water_drop</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Rappels d'arrosage</h3>
                <p className="text-xs text-slate-400 font-body">Calendriers de soins intelligents et notifications.</p>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-card-dark border border-white/5 backdrop-blur-sm">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary/10 shrink-0">
                <span className="material-symbols-outlined text-primary">local_florist</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Guides d'experts</h3>
                <p className="text-xs text-slate-400 font-body">Tutoriels étape par étape pour chaque plante.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="relative z-10 px-4 mt-8 mb-4">
          <h2 className="text-sm font-bold text-white mb-4 uppercase tracking-wider text-center opacity-80">Choisissez votre plan</h2>
          <div className="flex flex-col gap-3">
            {/* Yearly Plan (Selected) */}
            <label className="relative flex items-center justify-between p-1 cursor-pointer group">
              <input defaultChecked className="peer sr-only" name="plan" type="radio"/>
              {/* Card Background & Border */}
              <div className="absolute inset-0 bg-surface-dark rounded-2xl border-2 border-primary transition-all peer-checked:bg-primary/5"></div>
              {/* Best Value Badge */}
              <div className="absolute -top-3 right-4 bg-primary text-background-dark text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide z-10 shadow-[0_0_10px_rgba(19,236,91,0.4)]">
                Meilleure offre
              </div>
              <div className="relative z-10 flex items-center justify-between w-full p-4 pl-3">
                <div className="flex items-center gap-3">
                  <div className="size-5 rounded-full border-2 border-primary flex items-center justify-center peer-checked:bg-primary">
                    <div className="size-2.5 rounded-full bg-primary peer-checked:bg-background-dark"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-lg">Annuel</span>
                    <span className="text-primary text-xs font-bold">7 jours d'essai gratuit</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-white font-bold text-xl">29,99 €</span>
                  <span className="text-slate-400 text-xs font-body line-through">59,99 €</span>
                  <span className="text-slate-500 text-[10px] font-body mt-0.5">Soit 2,50 € / mois</span>
                </div>
              </div>
            </label>
            {/* Monthly Plan */}
            <label className="relative flex items-center justify-between p-1 cursor-pointer group">
              <input className="peer sr-only" name="plan" type="radio"/>
              {/* Card Background & Border */}
              <div className="absolute inset-0 bg-card-dark rounded-2xl border border-white/10 transition-all peer-checked:border-primary peer-checked:bg-primary/5 hover:border-white/20"></div>
              <div className="relative z-10 flex items-center justify-between w-full p-4 pl-3">
                <div className="flex items-center gap-3">
                  <div className="size-5 rounded-full border-2 border-slate-500 flex items-center justify-center peer-checked:border-primary">
                    <div className="size-2.5 rounded-full bg-transparent peer-checked:bg-primary"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-lg">Mensuel</span>
                    <span className="text-slate-400 text-xs font-body">Flexible, sans engagement</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-white font-bold text-xl">4,99 €</span>
                  <span className="text-slate-500 text-[10px] font-body mt-0.5">/ mois</span>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Trust Indicator */}
        <div className="relative z-10 px-6 mt-4 text-center">
          <p className="text-[10px] text-slate-500 font-body">
            Renouvellement automatique. Annulable à tout moment depuis les réglages de votre compte.
            <a className="underline hover:text-slate-300" href="#">Conditions</a> et <a className="underline hover:text-slate-300" href="#">Confidentialité</a>.
          </p>
        </div>
      </main>

      {/* Bottom Fixed CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-background-dark/90 backdrop-blur-xl border-t border-white/5 z-30">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          <button className="w-full bg-primary hover:bg-primary-dark text-background-dark font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(19,236,91,0.2)] hover:shadow-[0_0_30px_rgba(19,236,91,0.4)] active:scale-[0.98]">
            Démarrer l'essai gratuit
          </button>
          <p className="text-center text-[10px] text-slate-400 font-body">
            Aucun paiement aujourd'hui. 7 jours gratuits puis 29,99 €/an.
          </p>
        </div>
      </div>
    </div>
  );
}
