import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ShieldAlert } from 'lucide-react';

export default function OTPScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans antialiased">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-white/70 backdrop-blur-xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-container-low transition-colors"
        >
          <ChevronLeft className="text-primary w-6 h-6" />
        </button>
        <div className="flex-1 flex justify-center">
          <span className="font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary text-lg">
            EasyPay
          </span>
        </div>
        <div className="w-10" />
      </header>

      <main className="flex-grow pt-24 pb-12 px-6 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        {/* Animated Badge */}
        <div className="relative w-full mb-12 flex justify-center">
          <div className="absolute -top-6 w-24 h-24 bg-tertiary-fixed-dim/30 rounded-full blur-2xl opacity-40" />
          <div className="relative z-10 w-24 h-24 flex items-center justify-center bg-white rounded-[2rem] shadow-2xl shadow-primary/5">
            <ShieldAlert className="text-primary w-10 h-10 stroke-[1.5]" />
          </div>
        </div>

        {/* Headlines */}
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-black tracking-tight text-primary mb-3">
            Verification
          </h1>
          <p className="text-on-surface-variant font-medium text-base">
            We sent a code to your phone.
          </p>
          <p className="font-bold text-primary mt-2 text-lg">
            +92 300 ••• ••89
          </p>
        </div>

        {/* OTP Input Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-primary/5 mb-10"
        >
          <form className="flex justify-between gap-4" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            {[4, '', '', ''].map((val, i) => (
              <input 
                key={i}
                type="text"
                defaultValue={val}
                maxLength={1}
                className="w-14 h-20 text-center text-3xl font-display font-black border-0 border-b-2 border-outline-variant/30 bg-transparent text-primary transition-all focus:ring-0 focus:border-primary placeholder:text-outline-variant/20"
                placeholder="0"
              />
            ))}
          </form>
        </motion.div>

        {/* Buttons */}
        <div className="w-full space-y-8 text-center">
          <motion.button 
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            className="w-full py-5 rounded-2xl gradient-primary text-white font-display font-bold text-xl shadow-xl shadow-primary/20"
          >
            Verify
          </motion.button>
          
          <div>
            <span className="text-on-surface-variant font-medium text-sm">Didn't receive the code?</span>
            <button className="ml-2 text-primary font-black text-sm hover:underline underline-offset-4">
              Resend code
            </button>
          </div>
        </div>

        {/* Encryption Chip */}
        <div className="mt-auto pt-16">
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-secondary-container/20 text-on-secondary-container rounded-full text-[10px] font-bold tracking-[0.1em] uppercase border border-secondary-container/10">
            <ShieldAlert className="w-3.5 h-3.5 fill-on-secondary-container/10" strokeWidth={2.5} />
            Secure 256-bit Encryption
          </div>
        </div>
      </main>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-surface-container-low/50 to-transparent" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50" />
      </div>
    </div>
  );
}
