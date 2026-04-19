import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export default function SplashScreen() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    const navTimer = setTimeout(() => {
      navigate('/onboarding');
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-0 flex flex-col items-center justify-between px-8 py-12 overflow-hidden overflow-y-auto">
      {/* Background Layers */}
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-container to-tertiary" />
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay" 
          style={{ backgroundImage: 'radial-gradient(at 0% 0%, #0d47a1 0, transparent 50%), radial-gradient(at 100% 0%, #7023a0 0, transparent 50%)' }} 
        />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary-fixed/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-48 w-[600px] h-[600px] bg-tertiary-container/20 rounded-full blur-[120px]" />
      </div>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center space-y-6"
        >
          {/* Logo Icon */}
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center shadow-lg mb-4">
            <ShieldCheck className="text-secondary-fixed w-10 h-10" />
          </div>
          
          {/* Brand Name */}
          <h1 className="font-display font-black text-7xl md:text-8xl tracking-tighter text-white drop-shadow-2xl">
            EasyPay
          </h1>
          
          <p className="text-white/80 font-medium tracking-[0.2em] text-sm uppercase">
            The Sovereign Ledger
          </p>
        </motion.div>

        {/* Loading Progress */}
        <div className="mt-16 w-full max-w-sm">
          <div className="bg-white/10 backdrop-blur-md rounded-full p-1.5 flex items-center justify-between shadow-xl border border-white/10">
            <div className="flex-grow py-3 px-6">
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-secondary-fixed rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="pr-6">
              <span className="text-[10px] font-bold text-white/90 uppercase tracking-widest">
                Securing
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-screen-xl mx-auto flex flex-col items-center space-y-10">
        <div className="flex flex-col items-center space-y-4">
          <p className="text-white/50 text-[10px] font-bold tracking-[0.3em] uppercase">
            Trusted across Pakistan
          </p>
          <div className="flex gap-8 items-center opacity-30 invert grayscale">
            <img src="https://img.icons8.com/material-rounded/48/ffffff/bank.png" className="w-8 h-8" alt="bank" referrerPolicy="no-referrer" />
            <img src="https://img.icons8.com/material-rounded/48/ffffff/cash-in-hand.png" className="w-8 h-8" alt="pay" referrerPolicy="no-referrer" />
            <img src="https://img.icons8.com/material-rounded/48/ffffff/security-checked.png" className="w-8 h-8" alt="safe" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Language Selection */}
        <div className="flex items-center gap-1 bg-white/5 backdrop-blur-lg p-1 rounded-full border border-white/5">
          <button className="px-8 py-3 rounded-full bg-white text-primary text-sm font-bold shadow-sm transition-all active:scale-95">
            English
          </button>
          <button className="px-8 py-3 rounded-full text-white/70 text-lg transition-all hover:text-white active:scale-95">
            اردو
          </button>
        </div>

        {/* Compliance */}
        <div className="bg-secondary-container/10 border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-2">
          <ShieldCheck className="text-secondary-fixed w-4 h-4" />
          <span className="text-secondary-fixed/90 text-[10px] font-semibold tracking-wide uppercase">
            SBP Regulated Entity
          </span>
        </div>
      </footer>

      {/* Background Decorative Image */}
      <div className="fixed bottom-0 right-0 w-1/3 h-1/2 opacity-20 pointer-events-none mix-blend-soft-light z-[-1] overflow-hidden">
        <img 
          alt="Brand Texture" 
          className="w-full h-full object-cover transform scale-150 rotate-12" 
          src="https://picsum.photos/seed/tech/1920/1080?blur=10"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
