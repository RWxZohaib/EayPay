import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function OnboardingScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <main className="flex-grow flex flex-col px-6 pt-12 pb-8 overflow-hidden">
        {/* Header Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="font-display font-black tracking-tighter text-2xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">
            EasyPay
          </span>
        </motion.div>

        {/* Feature Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative w-full aspect-[4/5] mb-12"
        >
          <div className="absolute -right-8 -top-8 w-64 h-64 bg-primary-fixed-dim/30 rounded-full blur-3xl" />
          <div className="absolute -left-12 bottom-12 w-48 h-48 bg-secondary-fixed/20 rounded-full blur-3xl" />
          
          <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden bg-white shadow-2xl shadow-primary/5 border border-white">
            <img 
              alt="Digital Payment" 
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" 
              src="https://picsum.photos/seed/wallet/800/1000"
              referrerPolicy="no-referrer"
            />
            
            {/* Trust Chip */}
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/50">
              <ShieldCheck className="text-secondary w-4 h-4 fill-secondary/20" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">
                Secured by State Bank
              </span>
            </div>

            {/* Price Detail */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/30"
            >
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter mb-1">Instant Transfer</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xs font-display font-bold text-primary">Rs.</span>
                <span className="text-2xl font-display font-extrabold text-primary tracking-tighter">50,000</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-xs"
        >
          <h1 className="text-4xl font-display font-black leading-[1.1] tracking-tight text-primary mb-4">
            Fast & Secure Payments
          </h1>
          <p className="text-on-surface-variant font-medium leading-relaxed text-lg">
            Send money to anyone in Pakistan instantly. Experience the next generation of <span className="text-primary font-bold">Sovereign Banking</span>.
          </p>
        </motion.div>
      </main>

      {/* Navigation Controls */}
      <footer className="p-6 bg-white/40 backdrop-blur-md">
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="group relative overflow-hidden bg-primary text-white py-5 rounded-[1.25rem] font-display font-bold text-lg shadow-lg shadow-primary/20 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center justify-center gap-3">
              Next
              <ArrowRight className="w-5 h-5 flex-shrink-0" />
            </span>
          </motion.button>

          <button 
            onClick={() => navigate('/login')}
            className="py-4 text-on-surface-variant font-semibold text-sm hover:text-primary transition-colors flex items-center justify-center"
          >
            Skip for now
          </button>
        </div>

        {/* Pagination Indicators */}
        <div className="flex justify-center gap-2 mt-4 pb-2">
          <div className="w-8 h-1.5 rounded-full bg-primary" />
          <div className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
          <div className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
        </div>
      </footer>
    </div>
  );
}
