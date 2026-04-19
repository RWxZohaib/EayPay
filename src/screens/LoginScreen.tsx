import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';

export default function LoginScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center">
      {/* Header with Gradient */}
      <div className="w-full h-80 gradient-primary relative overflow-hidden flex items-center justify-center p-6">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary-fixed rounded-full blur-3xl" />
          <div className="absolute top-20 -right-20 w-80 h-80 bg-tertiary-fixed rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-black text-5xl tracking-tighter text-white mb-2"
          >
            EasyPay
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 font-medium tracking-wide"
          >
            The Sovereign Ledger of Pakistan
          </motion.p>
        </div>
      </div>

      {/* Login Card */}
      <main className="w-full max-w-md px-6 -mt-20 relative z-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass p-8 rounded-[2rem] shadow-2xl shadow-primary/10 border border-white/40"
        >
          <div className="mb-8">
            <h2 className="font-display font-bold text-3xl text-primary mb-2">Welcome Back</h2>
            <p className="text-on-surface-variant font-medium text-sm leading-relaxed">
              Please enter your mobile number to securely access your account.
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/otp'); }}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/60 ml-1">
                Mobile Number
              </label>
              <div className="flex items-center gap-3 p-4 bg-surface-container-low rounded-2xl border border-outline-variant/10 focus-within:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-2 border-r border-outline-variant/20 pr-3">
                  <div className="w-6 h-4 bg-emerald-700 flex flex-col justify-center items-center">
                    <div className="w-2 h-2 rounded-full border border-white/50" />
                  </div>
                  <span className="font-display font-bold text-primary">+92</span>
                </div>
                <input 
                  type="tel"
                  placeholder="300 1234567"
                  className="bg-transparent border-none focus:ring-0 w-full font-display text-lg tracking-[0.1em] text-on-surface placeholder:text-outline-variant/50"
                  maxLength={10}
                />
              </div>
            </div>

            {/* Trust Indicator */}
            <div className="flex items-center justify-center py-2">
              <div className="bg-secondary-container/20 px-4 py-2 rounded-full flex items-center gap-2">
                <Lock className="text-secondary w-3 h-3 fill-secondary/20" />
                <span className="text-[10px] font-bold text-on-secondary-container uppercase tracking-tight">
                  Bank-Grade Encryption Active
                </span>
              </div>
            </div>

            <motion.button 
              whileTap={{ scale: 0.98 }}
              className="w-full gradient-primary text-white font-display font-bold py-5 rounded-[1.25rem] shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-on-surface-variant font-medium text-sm">
              New user? <button className="text-primary font-bold hover:underline underline-offset-4">Register</button>
            </p>
          </div>
        </motion.div>

        {/* Security Bento */}
        <div className="mt-10 grid grid-cols-2 gap-4 pb-12">
          <div className="bg-surface-container-low p-5 rounded-3xl flex flex-col gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="text-tertiary w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-on-surface">Secure Access</h4>
              <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                Encrypted 2FA via SMS for every session.
              </p>
            </div>
          </div>
          <div className="bg-surface-container-low p-5 rounded-3xl flex flex-col gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <Zap className="text-secondary w-6 h-6 fill-secondary/10" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-on-surface">Quick Pay</h4>
              <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                Instant transfers across Pakistan.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Background Texture */}
      <div className="fixed bottom-0 left-0 w-full h-1/3 pointer-events-none opacity-20 z-0">
        <img 
          src="https://picsum.photos/seed/gradient/1200/400" 
          className="w-full h-full object-cover blur-3xl rounded-t-full"
          alt=""
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
