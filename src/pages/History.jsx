import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function History() {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-2 bg-background-light dark:bg-background-dark z-20">
        <Link to="/" className="flex items-center justify-center p-2 rounded-full text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-surface-dark transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-xl font-bold tracking-tight text-center flex-1 pr-10">Historique</h1>
      </div>

      {/* Search & Filter Section */}
      <div className="flex flex-col gap-4 px-4 py-2 bg-background-light dark:bg-background-dark z-10 shadow-sm border-b border-slate-200 dark:border-surface-dark/50">
        {/* Search Bar */}
        <label className="relative flex items-center w-full h-12 rounded-xl bg-white dark:bg-surface-dark shadow-sm ring-1 ring-slate-200 dark:ring-transparent focus-within:ring-2 focus-within:ring-primary transition-all">
          <div className="flex items-center justify-center pl-4 text-slate-400 dark:text-slate-500">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input className="w-full h-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base font-medium px-3 outline-none" placeholder="Rechercher une plante, une maladie..." type="text"/>
        </label>
        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 no-scrollbar">
          <button className="flex shrink-0 items-center justify-center px-4 py-2 rounded-full bg-primary text-background-dark font-bold text-sm transition-transform active:scale-95">
            Tous
          </button>
          <button className="flex shrink-0 items-center justify-center px-4 py-2 rounded-full bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300 font-medium text-sm border border-transparent dark:border-white/5 hover:bg-slate-300 dark:hover:bg-white/10 transition-colors active:scale-95">
            Saines
          </button>
          <button className="flex shrink-0 items-center justify-center px-4 py-2 rounded-full bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300 font-medium text-sm border border-transparent dark:border-white/5 hover:bg-slate-300 dark:hover:bg-white/10 transition-colors active:scale-95">
            À surveiller
          </button>
          <button className="flex shrink-0 items-center justify-center px-4 py-2 rounded-full bg-slate-200 dark:bg-surface-dark text-slate-700 dark:text-slate-300 font-medium text-sm border border-transparent dark:border-white/5 hover:bg-slate-300 dark:hover:bg-white/10 transition-colors active:scale-95">
            Critiques
          </button>
        </div>
      </div>

      {/* History List (Scrollable Area) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24 scrollbar-hide">
        {/* Month Divider */}
        <div className="flex items-center gap-4 pt-2">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Octobre 2023</h3>
          <div className="h-px bg-slate-200 dark:bg-surface-dark flex-1"></div>
        </div>

        {/* Item 1: Monstera (Healthy) */}
        <Link to="/result" className="group flex items-center gap-4 p-3 rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-white/5 hover:border-primary/50 dark:hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
          <div className="bg-slate-200 dark:bg-slate-800 rounded-xl w-16 h-16 shrink-0 bg-cover bg-center shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBON5h8ZYYzkYsrVA5FiYVGM1WztLtu8cbJTNMFfJb9JATKU0pQ-zorXgPjI1gsRGfV0hYULSRYFPOz2dPFIV610UKqjwL6HZ8xgAdhjyp_Ew0DXHrpmffrd2qVNBx3yZO0vlnPt_o1yC_TqhEVkK_1qKab0_iDpUkUxXwAmnv_drAtFjR0AyuhanNypEJ52JY5cOD_HcOw7ToY_ceCD_y_yDy8y7rdgci7N1vzUpJPWMPTdB4ol5YykcktY6ymJgKC8DFQhHPBsg')" }}></div>
          <div className="flex flex-col flex-1 justify-center min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-slate-900 dark:text-white text-lg font-bold truncate pr-2">Monstera Deliciosa</h4>
              <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap mt-1">24 Oct</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary/10 dark:bg-primary/20">
                <span className="material-symbols-outlined text-primary-dark dark:text-primary text-[16px]">check_circle</span>
                <span className="text-xs font-semibold text-primary-dark dark:text-primary">Saine</span>
              </div>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
        </Link>

        {/* Item 2: Rosier (Critical) */}
        <Link to="/result" className="group flex items-center gap-4 p-3 rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-white/5 hover:border-red-500/50 transition-all cursor-pointer relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
          <div className="bg-slate-200 dark:bg-slate-800 rounded-xl w-16 h-16 shrink-0 bg-cover bg-center shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCCupQf0rSJQpxwMgjVUcOA7QqG5BMjPS61QZ5uidFTdsRpb-BWmys1KwQBm8raHE_TNudbZSU8GFRWVCLPrbFkJlci97m25EWXedRDh9WBfL0hJnlj05e3sqNQqTsKFJvmts4WQpI4GF6j7La9Uo3izqRH2gJn3NNI5316nL7o6wvPFhfnxinkD97SjNl1YS5eFPoXOJsu5AS8H36U1U1sixku1XjNuIvhsyyWGbiylTDyv_utzuH0a6MI5IlkWI3W6jZb4-iwOw')" }}></div>
          <div className="flex flex-col flex-1 justify-center min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-slate-900 dark:text-white text-lg font-bold truncate pr-2">Rosier Ancien</h4>
              <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap mt-1">18 Oct</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-100 dark:bg-red-500/20">
                <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-[16px]">warning</span>
                <span className="text-xs font-semibold text-red-600 dark:text-red-400">Oïdium détecté</span>
              </div>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-red-400 transition-colors">chevron_right</span>
        </Link>

        {/* Item 3: Ficus (Warning) */}
        <Link to="/result" className="group flex items-center gap-4 p-3 rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-white/5 hover:border-amber-500/50 transition-all cursor-pointer relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
          <div className="bg-slate-200 dark:bg-slate-800 rounded-xl w-16 h-16 shrink-0 bg-cover bg-center shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1fqmIcwtsRPnUwo-xi8oEUdTteEou1_T2x6pCgnQ0V7kh5RGajh2vnDK3qLG29QMKu5fwZ2BPHTzxDpnT-QJDl7CTT2eCMAMdyUS0tEVoQ2Gm5mAPSHDe9aHc10eRDQl6A5aIOIleSqCrydQsp9me1hCy9jqh2uj9KQSPZj33DLuVEmWlVfdnDVx8g94V4ZBdNv2xZpHShZATkL3wN1to3DbNH1NREs5UeysIbnl95911lkJtkNZDo48ybckaGuhqw5t-0kuU_w')" }}></div>
          <div className="flex flex-col flex-1 justify-center min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-slate-900 dark:text-white text-lg font-bold truncate pr-2">Ficus Elastica</h4>
              <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap mt-1">12 Oct</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-500/20">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[16px]">water_drop</span>
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Manque d'eau</span>
              </div>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-amber-400 transition-colors">chevron_right</span>
        </Link>

        {/* Month Divider */}
        <div className="flex items-center gap-4 pt-4">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Septembre 2023</h3>
          <div className="h-px bg-slate-200 dark:bg-surface-dark flex-1"></div>
        </div>

        {/* Item 4: Tomate (Warning) */}
        <Link to="/result" className="group flex items-center gap-4 p-3 rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-white/5 hover:border-amber-500/50 transition-all cursor-pointer relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
          <div className="bg-slate-200 dark:bg-slate-800 rounded-xl w-16 h-16 shrink-0 bg-cover bg-center shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB5UgQK5LIf7LAJgFXSAIkmrK-HSKY-_segeDIClGHppfFr3tD1PcyZObVHfCZoVH1v0VV6EATvMVO3JFummyIA5v0YGjwplWKNN4O0bc0l-d7l9SZgizXQX8L8uS58NXIPlFh9hL9SEWHpTx6zWOgqtRbIb8idJrxOB0sLAX9iwtrVO7LxPIaEPrWJibb5LOIAvwW0CCaYj3AL3SNNlKXs0vDnSWyCJUqs-DEv6AK01ezGd0I-pRdYzIKKFwdWPJBKqlb8DpaBBA')" }}></div>
          <div className="flex flex-col flex-1 justify-center min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-slate-900 dark:text-white text-lg font-bold truncate pr-2">Tomate Cerise</h4>
              <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap mt-1">28 Sept</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-500/20">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[16px]">bug_report</span>
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Pucerons probables</span>
              </div>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-amber-400 transition-colors">chevron_right</span>
        </Link>

        {/* Item 5: Unknown Plant (Inconnu) */}
        <Link to="/result" className="group flex items-center gap-4 p-3 rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-slate-100 dark:border-white/5 hover:border-slate-300 dark:hover:border-slate-600 transition-all cursor-pointer relative overflow-hidden opacity-75 hover:opacity-100">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-400 dark:bg-slate-600"></div>
          <div className="bg-slate-200 dark:bg-slate-800 rounded-xl w-16 h-16 shrink-0 flex items-center justify-center text-slate-400 dark:text-slate-500">
            <span className="material-symbols-outlined text-[32px]">image_not_supported</span>
          </div>
          <div className="flex flex-col flex-1 justify-center min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-slate-900 dark:text-white text-lg font-bold truncate pr-2 italic">Plante Inconnue</h4>
              <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap mt-1">02 Sept</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/50">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 text-[16px]">help</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Analyse échouée</span>
              </div>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 transition-colors">chevron_right</span>
        </Link>
        {/* End of list spacer */}
        <div className="h-8"></div>
      </div>

      {/* Floating Action Button */}
      <Link to="/scanner" className="absolute bottom-24 right-4 h-14 w-14 rounded-full bg-primary text-background-dark shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-30">
        <span className="material-symbols-outlined text-[28px]">add_a_photo</span>
      </Link>

      {/* Bottom Navigation Bar */}
      <div className="flex gap-2 border-t border-slate-200 dark:border-surface-dark/50 bg-white dark:bg-surface-dark px-4 pb-6 pt-2 z-20">
        <Link to="/" className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-primary transition-colors group">
          <div className="flex h-8 items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[24px]">home</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Accueil</p>
        </Link>
        <Link to="/history" className="flex flex-1 flex-col items-center justify-end gap-1 text-primary dark:text-primary">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined text-[24px] fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Historique</p>
        </Link>
        <Link to="#" className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-primary transition-colors group">
          <div className="flex h-8 items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[24px]">groups</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Communauté</p>
        </Link>
        <Link to="#" className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-primary transition-colors group">
          <div className="flex h-8 items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-[24px]">person</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Profil</p>
        </Link>
      </div>
    </div>
  );
}
