import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Scanner() {
  const navigate = useNavigate();

  const handleCapture = () => {
    // Simulate capture delay then navigate
    setTimeout(() => {
      navigate('/result');
    }, 500);
  };

  return (
    <div className="relative flex h-screen w-full flex-col max-w-md mx-auto bg-black overflow-hidden shadow-2xl">
      {/* Live Camera Feed Simulation */}
      <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQEbj5YETUDFYTwDHIBywHO4TFiYIKXu_moYZ_DjOPp0musGIGsUbcl724ijqiCDff2IJkwwq5XA8_jUd0zQlpa9_gRmNi7E8gRwCfl_-GSKiAj8KIZ6F9LNGR02d2simTqcT3E2uM2ZFLaLrqhM-8c96Cb-fXcyuOfxTWGts59pcdqozS2V_0VlCpDSrrDlK0zxOZSEo5Ou9AcjmJJH1tE6MHx0RyWua5afog7G5wkyBiDba-jbUxMrnPKubMK6h8XySthIvYJA')" }}>
        {/* Overlay Gradient for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
      </div>

      {/* Header Controls */}
      <div className="relative z-10 flex items-center justify-between p-4 pt-12">
        <Link to="/" className="flex size-10 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors">
          <span className="material-symbols-outlined text-2xl">close</span>
        </Link>
        <div className="flex items-center gap-2 rounded-full bg-black/30 backdrop-blur-md px-3 py-1 border border-white/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs font-medium text-white tracking-wide uppercase">AI Ready</span>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-primary/20 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">flash_on</span>
        </button>
      </div>

      {/* Main Viewfinder Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        {/* Scanning Frame */}
        <div className="relative w-full aspect-[3/4] max-h-[60vh] rounded-2xl border border-white/20 overflow-hidden">
          {/* Corner Brackets */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg shadow-[0_0_10px_rgba(19,236,91,0.5)]"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg shadow-[0_0_10px_rgba(19,236,91,0.5)]"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg shadow-[0_0_10px_rgba(19,236,91,0.5)]"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg shadow-[0_0_10px_rgba(19,236,91,0.5)]"></div>

          {/* Central Focus Reticle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 border border-white/30 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_#13ec5b]"></div>
            </div>
          </div>

          {/* Helper Text inside frame */}
          <div className="absolute bottom-8 left-0 right-0 text-center px-4">
            <p className="text-white font-medium text-lg drop-shadow-md">Scanner une plante</p>
            <p className="text-primary/90 text-sm font-normal mt-1 drop-shadow-md">Placez la feuille au centre</p>
          </div>
        </div>
      </div>

      {/* Bottom Controls Section */}
      <div className="relative z-10 pb-8 pt-4 bg-gradient-to-t from-black via-black/90 to-transparent">
        {/* Shooting Modes / Tips Mini-Bar */}
        <div className="flex justify-center mb-6 overflow-x-auto no-scrollbar">
          <div className="flex gap-6 px-4">
            <button className="text-white/50 text-sm font-medium hover:text-white transition-colors">Code QR</button>
            <button className="text-primary text-sm font-bold tracking-wide relative">
              DIAGNOSTIC
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
            </button>
            <button className="text-white/50 text-sm font-medium hover:text-white transition-colors">Identification</button>
          </div>
        </div>

        {/* Main Actions */}
        <div className="flex items-center justify-evenly px-6 gap-4">
          {/* Gallery Button */}
          <button className="flex flex-col items-center gap-1 group">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-dark border border-white/10 text-white hover:bg-white/10 transition-all active:scale-95">
              <span className="material-symbols-outlined text-2xl group-hover:text-primary transition-colors">photo_library</span>
            </div>
            <span className="text-[10px] font-medium text-white/60">Galerie</span>
          </button>

          {/* Shutter Button */}
          <div className="relative group cursor-pointer" onClick={handleCapture}>
            {/* Outer ring glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-emerald-500/20 rounded-full blur group-hover:blur-md transition-all"></div>
            <button className="relative flex size-20 items-center justify-center rounded-full border-4 border-white bg-transparent p-1 transition-transform active:scale-95">
              <div className="h-full w-full rounded-full bg-primary shadow-[0_0_15px_rgba(19,236,91,0.4)] group-hover:bg-white transition-colors duration-300"></div>
            </button>
          </div>

          {/* Tips Button */}
          <button className="flex flex-col items-center gap-1 group">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-dark border border-white/10 text-white hover:bg-white/10 transition-all active:scale-95">
              <span className="material-symbols-outlined text-2xl group-hover:text-primary transition-colors">lightbulb</span>
            </div>
            <span className="text-[10px] font-medium text-white/60">Conseils</span>
          </button>
        </div>
      </div>

      {/* Tips Overlay (Visible on scroll or click, but here represented as a bottom sheet hint) */}
      <div className="relative z-10 px-4 pb-2">
        <div className="mx-auto w-12 h-1 bg-white/20 rounded-full mb-2"></div>
      </div>

      {/* Optional: Floating Tips Card (Contextual) - Added keyframe animation in Tailwind config or inline style */}
      <div className="fixed bottom-32 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-sm pointer-events-none opacity-0 animate-[fadeInUp_0.5s_ease-out_1s_forwards]">
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-3 rounded-lg flex items-center gap-3 shadow-lg">
          <div className="bg-primary/20 p-2 rounded-full text-primary shrink-0">
            <span className="material-symbols-outlined text-sm">wb_sunny</span>
          </div>
          <div>
            <p className="text-xs text-white font-bold">Conseil IA</p>
            <p className="text-[10px] text-white/80 leading-tight">Évitez les contre-jours pour un meilleur diagnostic.</p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translate(-50%, 20px);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
      `}</style>
    </div>
  );
}
