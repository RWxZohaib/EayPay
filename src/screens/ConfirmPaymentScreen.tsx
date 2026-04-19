import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, HelpCircle, ShieldCheck, Wallet, CheckCircle2, ArrowRight } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ConfirmPaymentScreen() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans antialiased">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-white/70 backdrop-blur-xl">
        <button 
          onClick={() => navigate(-1)}
          className="text-primary hover:opacity-80 transition-opacity active:scale-90"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="font-display font-black text-xl tracking-tight text-primary">Sovereign Pay</h1>
        <button className="text-primary hover:opacity-80 transition-opacity active:scale-90">
          <HelpCircle className="w-6 h-6" />
        </button>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-md mx-auto w-full space-y-10">
        {/* Merchant Profile */}
        <section className="flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative mb-6"
          >
            <div className="w-24 h-24 rounded-[2rem] bg-white shadow-2xl p-4 flex items-center justify-center border border-surface-container-low">
              <img 
                src="https://picsum.photos/seed/market/200/200" 
                className="w-full h-full rounded-2xl object-cover" 
                alt="Merchant"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary-container px-3 py-1 rounded-full flex items-center gap-1 shadow-xl border border-secondary-container/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-on-secondary-container fill-on-secondary-container/10" />
              <span className="text-[10px] font-black text-on-secondary-container tracking-wider uppercase">Verified</span>
            </div>
          </motion.div>
          <h2 className="font-display text-2xl font-black text-primary text-center">Al-Fatah SupermarketLocal</h2>
          <p className="text-on-surface-variant font-medium text-sm mt-1">Lahore, Gulberg III Branch</p>
        </section>

        {/* Input Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-primary/5 relative overflow-hidden border border-white"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
          
          <div className="flex flex-col items-center relative z-10">
            <label className="text-on-surface-variant font-bold text-[10px] font-black tracking-[0.2em] uppercase mb-6">
              Enter Amount to Pay
            </label>
            <div className="flex items-baseline justify-center w-full gap-2 mb-4">
              <span className="font-display text-2xl font-black text-primary opacity-40">PKR</span>
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full text-center font-display text-6xl font-black text-primary bg-transparent border-none focus:ring-0 placeholder:text-surface-container-low"
                placeholder="0.00"
                autoFocus
              />
            </div>
            
            <div className="w-full h-px bg-outline-variant/10 mb-8" />
            
            <div className="flex items-center gap-2 bg-surface px-5 py-2.5 rounded-full border border-surface-container-low">
              <ShieldCheck className="text-secondary w-4 h-4 fill-secondary/10" />
              <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-tight">
                Secure Sovereign Ledger Payment
              </span>
            </div>
          </div>
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low/50 p-6 rounded-3xl border border-white/50">
            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-2">From Wallet</p>
            <div className="flex items-center gap-2">
              <Wallet className="text-primary w-5 h-5" />
              <span className="font-display font-black text-primary text-sm">Personal</span>
            </div>
          </div>
          <div className="bg-surface-container-low/50 p-6 rounded-3xl border border-white/50">
            <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-2">Transaction Fee</p>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-secondary w-5 h-5 fill-secondary/10" />
              <span className="font-display font-black text-primary text-sm">PKR 0.00</span>
            </div>
          </div>
        </div>

        {/* Action */}
        <div className="space-y-6">
          <motion.button 
            whileTap={{ scale: 0.97 }}
            className="w-full py-5 px-8 rounded-[1.25rem] gradient-primary text-white font-display font-bold text-xl shadow-2xl shadow-primary/20 flex items-center justify-center gap-3"
          >
            Pay Now
            <ArrowRight className="w-6 h-6" />
          </motion.button>
          <p className="text-center text-on-surface-variant font-medium text-[10px] px-8 leading-relaxed">
            By proceeding, you authorize Sovereign Pay to deduct the specified amount from your ledger balance.
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
