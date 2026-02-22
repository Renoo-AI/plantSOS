import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();

  const links = [
    { to: "/", icon: "home", label: "Accueil" },
    { to: "/history", icon: "potted_plant", label: "Mes Plantes" },
    { to: "/community", icon: "groups", label: "Communauté" }, // Placeholder route
    { to: "/profile", icon: "person", label: "Profil" }, // Placeholder route
  ];

  return (
    <>
      {/* Mobile Bottom Navigation - Hidden on md+ */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light dark:bg-background-dark/95 border-t border-slate-200 dark:border-white/5 px-6 pb-6 pt-3 z-50 md:hidden backdrop-blur-md">
        <ul className="flex justify-between items-end">
          {links.map((link, index) => {
            // Mobile layout specific: Insert spacer for FAB
             if (index === 2) {
               return (
                 <React.Fragment key="spacer">
                   <li className="w-12"></li>
                   <li className="flex-1">
                     <NavLink to={link.to} className={({ isActive }) => `flex flex-col items-center gap-1 group transition-colors ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-primary'}`}>
                       <span className={`material-symbols-outlined group-hover:scale-110 transition-transform ${location.pathname === link.to ? 'filled' : ''}`} style={location.pathname === link.to ? { fontVariationSettings: "'FILL' 1" } : {}}>
                         {link.icon}
                       </span>
                       <span className="text-[10px] font-medium">{link.label}</span>
                     </NavLink>
                   </li>
                 </React.Fragment>
               );
             }
            return (
              <li key={link.to} className="flex-1">
                <NavLink to={link.to} className={({ isActive }) => `flex flex-col items-center gap-1 group transition-colors ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-primary'}`}>
                  <span className={`material-symbols-outlined group-hover:scale-110 transition-transform ${location.pathname === link.to ? 'filled' : ''}`} style={location.pathname === link.to ? { fontVariationSettings: "'FILL' 1" } : {}}>
                    {link.icon}
                  </span>
                  <span className="text-[10px] font-medium">{link.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Sidebar Navigation - Visible on md+ */}
      <nav className="hidden md:flex flex-col w-64 border-r border-slate-200 dark:border-white/5 bg-background-light dark:bg-surface-dark h-full fixed left-0 top-0 bottom-0 z-40 p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10 px-2">
           <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
             <span className="material-symbols-outlined text-background-dark text-2xl">spa</span>
           </div>
           <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">PlantSOS</h1>
        </div>

        <ul className="space-y-2 flex-1">
          <li className="mb-6">
            <NavLink to="/scanner" className={({ isActive }) => `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-bold ${isActive ? 'bg-primary text-background-dark shadow-lg shadow-primary/30 scale-[1.02]' : 'bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10'}`}>
              <span className="material-symbols-outlined filled" style={{ fontVariationSettings: "'FILL' 1" }}>add_a_photo</span>
              <span>Nouveau Scan</span>
            </NavLink>
          </li>

          <div className="h-px bg-slate-200 dark:bg-white/5 my-4 mx-2"></div>

          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-sm ${isActive ? 'bg-primary/10 text-primary-dark dark:text-primary' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}>
                <span className={`material-symbols-outlined text-xl ${isActive ? 'filled' : ''}`} style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Pro Banner Sidebar */}
        <div className="mt-auto">
          <div className="bg-gradient-to-br from-surface-dark to-background-dark border border-white/10 rounded-2xl p-5 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-24 h-24 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-colors"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-primary">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">PlantSOS Pro</span>
              </div>
              <p className="text-xs text-slate-400 mb-4 font-medium leading-relaxed">Accédez à l'expertise illimitée et sauvez toutes vos plantes.</p>
              <NavLink to="/pro" className="block w-full py-2.5 bg-primary text-background-dark text-center text-xs font-bold uppercase tracking-wide rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5">
                Passer Premium
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
