import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, HelpCircle, Zap, Image as ImageIcon, QrCode, ShieldCheck } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ScanQRScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased overflow-hidden">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-all active:scale-90"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
          </button>
          <h1 className="font-display font-black text-xl tracking-tight">Scan QR</h1>
        </div>
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-all active:scale-90">
          <HelpCircle className="w-6 h-6 stroke-[2.5]" />
        </button>
      </header>

      {/* Camera Canvas */}
      <main className="relative h-screen w-full flex flex-col items-center justify-center">
        {/* Mock Camera Feed */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Retail View" 
            className="w-full h-full object-cover opacity-60" 
            src="https://picsum.photos/seed/store/1080/1920"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Overlay Layers */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center">
          {/* Scanning Frame */}
          <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
            {/* Frame Corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-secondary-fixed rounded-tl-3xl shadow-[0_0_15px_rgba(141,245,228,0.4)]" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-secondary-fixed rounded-tr-3xl shadow-[0_0_15px_rgba(141,245,228,0.4)]" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-secondary-fixed rounded-bl-3xl shadow-[0_0_15px_rgba(141,245,228,0.4)]" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-secondary-fixed rounded-br-3xl shadow-[0_0_15px_rgba(141,245,228,0.4)]" />
            
            {/* Scanning Line */}
            <motion.div 
              className="absolute left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-secondary-fixed to-transparent shadow-[0_0_20px_rgba(141,245,228,1)] z-20"
              initial={{ top: '10%' }}
              animate={{ top: '90%' }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />

            {/* Clear Center */}
            <div className="w-[calc(100%-8px)] h-[calc(100%-8px)] rounded-2xl border border-white/10" />
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 px-10 text-center text-white/90 font-bold uppercase tracking-[0.2em] text-[10px]"
          >
            Align the QR code within the frame to scan
          </motion.p>
        </div>

        {/* Control Buttons */}
        <div className="absolute bottom-40 z-20 flex gap-12">
          <ControlItem icon={Zap} label="Flash" />
          <ControlItem icon={ImageIcon} label="Gallery" />
        </div>
      </main>

      {/* Navigation */}
      <div className="fixed bottom-0 w-full z-50">
        <BottomNav />
      </div>

      {/* Trust Chip */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-30">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-secondary-fixed/90 backdrop-blur-md px-5 py-2 rounded-full flex items-center gap-2 shadow-2xl shadow-secondary-fixed/20"
        >
          <ShieldCheck className="text-on-secondary-fixed w-4 h-4 fill-on-secondary-fixed/20" />
          <span className="text-[10px] font-black text-on-secondary-fixed uppercase tracking-widest">
            Encrypted Scan
          </span>
        </motion.div>
      </div>

      {/* Bottom Nav Overrides for Dark Mode */}
      <style>{`
        nav { background: rgba(15, 23, 42, 0.8) !important; color: #94a3b8 !important; border-top-color: transparent !important; }
        nav .text-primary { color: #8df5e4 !important; }
        nav .bg-primary { background: #003178 !important; }
        nav span { color: inherit; }
        nav .text-on-surface-variant { color: #64748b !important; }
      `}</style>
    </div>
  );
}

function ControlItem({ icon: Icon, label }: any) {
  return (
    <div className="flex flex-col items-center gap-3 group">
      <motion.button 
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 rounded-[1.5rem] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white/20 transition-all shadow-xl"
      >
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </motion.button>
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">{label}</span>
    </div>
  );
}
