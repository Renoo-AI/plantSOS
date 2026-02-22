import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Result() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col overflow-hidden">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-primary/10 px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-surface-dark transition-colors text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-center flex-1 truncate px-2">Résultat du diagnostic</h1>
        <button className="flex items-center text-primary font-medium text-sm hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined mr-1 text-lg">ios_share</span>
          Partager
        </button>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto pb-28">
        <div className="p-4 space-y-6 max-w-md mx-auto w-full">
          {/* Plant Image & Identification Card */}
          <div className="relative group rounded-2xl overflow-hidden bg-surface-dark shadow-lg border border-primary/10">
            {/* Image Container */}
            <div className="relative h-64 w-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10 opacity-90"></div>
              <img alt="Close up of a monstera leaf with brown spots" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkaa9yUaP4Vx-s-ycX2HN1RajYfNnMH8CLX1idVBEVxczYBRbT1eZsVJrSmFPEqIB5QyiLvs_IaT4hNIZPtRTWwFFn6_MwtE59LokY71O6wPxuNaEJBMcV3Srs8l1hlEIrmmVQeHCj9fxQ-IxJMfxb4nCWfHWA7EZ4CFy6MOy9AWh7fNA30iiCUQJm1s-EqmREy2VNQ9cGwtseUf2dq71K341fNdeuXMThBIP4BGyO5xDt9v5pRsen5pzX_VHAjkp1zu6u9VmlZA"/>
              {/* AI Scan Overlay Animation Suggestion */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 z-20"></div>
              {/* Floating Badges on Image */}
              <div className="absolute top-3 left-3 z-20 flex gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-sm text-primary border border-primary/30">
                  <span className="material-symbols-outlined text-sm mr-1">auto_awesome</span>
                  Confiance IA: 98%
                </span>
              </div>
            </div>
            {/* Info Section */}
            <div className="relative z-20 -mt-12 px-5 pb-5">
              <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Monstera Deliciosa</h2>
              <p className="text-slate-400 text-sm mb-4">Analysé le 24 Oct, 14:30</p>
              {/* Status Bar */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-red-500/10 border border-red-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                    <span className="material-symbols-outlined fill-1" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                  </div>
                  <div>
                    <p className="text-xs text-red-300 font-medium uppercase tracking-wider">État de santé</p>
                    <p className="text-red-400 font-bold text-lg leading-none">Critique</p>
                  </div>
                </div>
                {/* Simple meter visual */}
                <div className="flex gap-1">
                  <div className="w-2 h-6 rounded-sm bg-primary/20"></div>
                  <div className="w-2 h-6 rounded-sm bg-primary/20"></div>
                  <div className="w-2 h-6 rounded-sm bg-red-500"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Symptoms Section */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary">coronavirus</span>
              <h3 className="text-xl font-bold">Symptômes détectés</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-dark border border-white/5 p-3 rounded-xl flex items-start gap-3">
                <span className="material-symbols-outlined text-yellow-500 mt-0.5 text-xl">blur_on</span>
                <div>
                  <p className="font-bold text-slate-200">Taches foliaires</p>
                  <p className="text-xs text-slate-400 mt-1">Marques brunes ou noires irrégulières.</p>
                </div>
              </div>
              <div className="bg-surface-dark border border-white/5 p-3 rounded-xl flex items-start gap-3">
                <span className="material-symbols-outlined text-yellow-500 mt-0.5 text-xl">opacity</span>
                <div>
                  <p className="font-bold text-slate-200">Excès d'eau</p>
                  <p className="text-xs text-slate-400 mt-1">Racines potentiellement asphyxiées.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Treatment Plan */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">healing</span>
                <h3 className="text-xl font-bold">Protocole de soin</h3>
              </div>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">Prioritaire</span>
            </div>
            <div className="space-y-4 relative pl-4 border-l border-primary/20 ml-2">
              {/* Step 1 */}
              <div className="relative pl-6">
                <div className="absolute -left-[25px] top-0 w-8 h-8 rounded-full bg-surface-dark border-2 border-primary flex items-center justify-center text-primary font-bold text-sm shadow-[0_0_10px_rgba(19,236,91,0.3)]">1</div>
                <div className="bg-surface-dark p-4 rounded-xl border border-white/5">
                  <h4 className="font-bold text-lg text-white mb-2">Isoler la plante</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Séparez immédiatement votre Monstera des autres plantes pour éviter la propagation de potentiels champignons ou parasites.
                  </p>
                </div>
              </div>
              {/* Step 2 */}
              <div className="relative pl-6">
                <div className="absolute -left-[25px] top-0 w-8 h-8 rounded-full bg-surface-dark border border-primary/50 text-slate-400 flex items-center justify-center font-bold text-sm">2</div>
                <div className="bg-surface-dark p-4 rounded-xl border border-white/5">
                  <h4 className="font-bold text-lg text-white mb-2">Couper les parties infectées</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Utilisez des ciseaux stérilisés pour retirer les feuilles présentant des taches brunes importantes (&gt;50% de la surface).
                  </p>
                </div>
              </div>
              {/* Step 3 */}
              <div className="relative pl-6">
                <div className="absolute -left-[25px] top-0 w-8 h-8 rounded-full bg-surface-dark border border-primary/50 text-slate-400 flex items-center justify-center font-bold text-sm">3</div>
                <div className="bg-surface-dark p-4 rounded-xl border border-white/5">
                  <h4 className="font-bold text-lg text-white mb-2">Ajuster l'arrosage</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Laissez le terreau sécher complètement sur 3-4 cm avant d'arroser à nouveau. Réduisez la fréquence.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button className="text-xs flex items-center bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors text-primary border border-primary/20">
                      <span className="material-symbols-outlined text-sm mr-1">alarm</span>
                      Définir un rappel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Disclaimer */}
          <p className="text-center text-xs text-slate-500 mt-6 px-4 pb-4">
            Ce diagnostic est généré par une IA. En cas de doute persistant, consultez un spécialiste en jardinerie.
          </p>
        </div>
      </main>

      {/* Bottom Fixed Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-dark/80 backdrop-blur-xl border-t border-white/5 z-50">
        <div className="max-w-md mx-auto flex gap-3">
          <Link to="/scanner" className="flex-1 bg-surface-dark text-white font-semibold py-3.5 px-4 rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">restart_alt</span>
            Nouveau
          </Link>
          <Link to="/history" className="flex-[2] bg-primary text-background-dark font-bold py-3.5 px-4 rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(19,236,91,0.3)] flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">bookmark_add</span>
            Sauvegarder
          </Link>
        </div>
      </div>
    </div>
  );
}
