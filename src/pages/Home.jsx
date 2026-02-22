import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative w-full h-full min-h-screen bg-background-light dark:bg-background-dark flex flex-col overflow-hidden shadow-2xl mx-auto max-w-md">
      {/* Header Section */}
      <header className="pt-12 px-5 pb-6 flex items-center justify-between sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm">
        <div className="flex flex-col">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Dimanche, 12 Mai</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Bonjour, Jardinier <span className="text-primary animate-pulse">👋</span></h1>
        </div>
        <button className="relative group">
          <div className="h-10 w-10 rounded-full bg-surface-dark overflow-hidden ring-2 ring-primary/30 group-hover:ring-primary transition-all">
            <img alt="User Profile Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXyXbVwJ_q_iYHpqP6dGZIwVD2pIT8GgfRFQEmdMZRiLjcq6BMS6cE4U41GagV2BXB1LlgGW9lgPF8uQE0lnLrMSc-hi6qZVaGIAkouVMaSOHMHT_RjRVpKBlZ3e3BgGWVuBo8pjea8cTSGh9MzoSrFRGl_upMGcC09RHRZd6GMDgsmWMab1BPJPqGpuJHEz2aaet8XCy2QPEMiwAIh1U9TgxQmAs4RTUtccKgwSzl5xXz3K9wFHvnFMy6X95m8yzQaLzWnhFI0g"/>
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-background-dark"></div>
        </button>
      </header>

      {/* Main Content (Scrollable) */}
      <main className="flex-1 overflow-y-auto px-5 pb-24 scrollbar-hide">
        {/* Quick Stats */}
        <section className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-4xl text-primary">spa</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">En santé</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">12</span>
              <span className="text-xs text-primary font-medium">+2</span>
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-4xl text-orange-400">warning</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">Attention requise</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">3</span>
              <span className="text-xs text-orange-400 font-medium">Urgent</span>
            </div>
          </div>
        </section>

        {/* Tip of the Day */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Conseil du jour</h2>
            <button className="text-primary text-sm font-medium hover:underline">Voir plus</button>
          </div>
          <div className="bg-gradient-to-br from-[#1a3a2a] to-[#0f241a] rounded-2xl p-5 relative overflow-hidden border border-white/5">
            {/* Decorational circles */}
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="flex gap-4 items-start relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-2xl">water_drop</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white mb-1">L'arrosage d'hiver</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Évitez l'arrosage excessif en hiver. Vérifiez toujours la terre sur 2cm de profondeur avant d'ajouter de l'eau.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scan Action (Floating Visual) */}
        <Link to="/scanner" className="relative block w-full h-24 mb-6 rounded-2xl overflow-hidden group cursor-pointer shadow-lg shadow-primary/10">
          <img alt="Close up of green leaves with water drops" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp-Jb2oXo0j_Szn5rUGRrdd6-wB2Etfkh-itV9ouD095ZUjqTO5I_Nm1fLylXQM3tO-1O7_Geq3uu-Gaw-RS8zQIMUaNpzDOPPvXSYgI88PmVUJHL1xgp6MIqHbzo_a227teIoVE0sM36_U6FlmnSCusJ31OisPWeb-ZM9DJM9NRJUhQ31CrVWEdDnjLhzvqqdvKhp9hAm6PilVbWG48Ake9QvBpZ09MCbNEW1koXEGRNWQ0HMDvlXUCJYxLIGEJnyHNGPH_BOUA"/>
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/80 to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-between px-6">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-primary tracking-wider uppercase mb-1">Scanner IA</span>
              <span className="text-xl font-bold text-white">Nouveau diagnostic</span>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(19,236,91,0.5)] group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-background-dark text-2xl">center_focus_strong</span>
            </div>
          </div>
        </Link>

        {/* Recent Plants */}
        <section className="pb-6">
          <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-slate-100">Récemment scanné</h2>
          <div className="space-y-3">
            {/* Item 1 */}
            <Link to="/result" className="flex items-center gap-4 bg-white dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-white/5 hover:border-primary/30 transition-colors cursor-pointer">
              <div className="w-16 h-16 rounded-lg bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0">
                <img alt="Monstera Deliciosa plant leaf" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuW87Yw8HOrc9_qOJx59h9SBgJrSAb8NCV8R1geSeEGCwI9Gvv3236D_WvPBznZaZ-POwIL_wRpEtaG87VGgfO2AKoqQn36a9R4NTwLJw_R0Y0wypwPrZxWRvnk_LWpcoZgAC7M2nmLu-hocSfjl1YWIMmpd9EuOQrpt_B61QyhOpv2GH292lP9ijLCAzHHl5IIfMwSMiYlK2sJRxsQ5AgvuarxjRoERspipFaqz9ogGDot3_h-8jwRuzKJmOyS_1-mnPIxu-EEg"/>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Monstera Deliciosa</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Scanné il y a 2h</p>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wide">En bonne santé</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </Link>
            {/* Item 2 */}
            <Link to="/result" className="flex items-center gap-4 bg-white dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-white/5 hover:border-primary/30 transition-colors cursor-pointer">
              <div className="w-16 h-16 rounded-lg bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0">
                <img alt="Wilting peace lily plant" className="w-full h-full object-cover grayscale-[30%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTVOg0KEGMiB_hvwRJ7glgCY0crg7gZPi4MiNvEA8SYDsMzLYOUjLE8i5_fsCwOr8EdvXKUg1jH__tT0_GjuTVWkSkCKgj1TEhSWrxDhnL0Rjxje-MAtv6ac3j5tNFulyN0deipSK95SIAPNhvyoltSBWN64yq6UTdfevyQ40MlscfVbI_bCvOcJ1qXUhsBBmElCfIDK-OW8CvjmFOHWtSL5RzCHhCVDFSbzrAt_GnapbdAON3bxo0BV6e5v13LCVi3iShBD9K9Q"/>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Spathiphyllum</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Scanné hier</p>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-orange-400/10 border border-orange-400/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                  <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wide">Manque d'eau</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <Link to="/scanner" className="pointer-events-auto h-16 w-16 rounded-full bg-primary text-background-dark shadow-[0_4px_20px_rgba(19,236,91,0.4)] flex items-center justify-center transform hover:scale-105 active:scale-95 transition-all border-4 border-background-dark">
          <span className="material-symbols-outlined text-3xl">add_a_photo</span>
        </Link>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-background-light dark:bg-[#0c1a11] border-t border-slate-200 dark:border-white/5 px-6 pb-6 pt-3 z-30">
        <ul className="flex justify-between items-end">
          <li className="flex-1">
            <Link to="/" className="flex flex-col items-center gap-1 group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform filled" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
              <span className="text-[10px] font-medium text-primary">Accueil</span>
            </Link>
          </li>
          <li className="flex-1">
            <Link to="/history" className="flex flex-col items-center gap-1 group text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">potted_plant</span>
              <span className="text-[10px] font-medium">Mes Plantes</span>
            </Link>
          </li>
          <li className="w-12">{/* Spacer for FAB */}</li>
          <li className="flex-1">
            <Link to="#" className="flex flex-col items-center gap-1 group text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">groups</span>
              <span className="text-[10px] font-medium">Communauté</span>
            </Link>
          </li>
          <li className="flex-1">
            <Link to="#" className="flex flex-col items-center gap-1 group text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">person</span>
              <span className="text-[10px] font-medium">Profil</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
