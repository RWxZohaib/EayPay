import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, Search, Bolt, Droplets, Wifi, Wind, 
  Smartphone, ChevronRight, PlusCircle, Bookmark
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { cn } from '../lib/utils';

export default function PayBillsScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface pb-32">
       {/* Top Bar */}
       <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-white/70 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img src="https://picsum.photos/seed/zain/100/100" className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
          </div>
        </div>
        <h1 className="font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary text-lg">
          EasyPay
        </h1>
        <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
          <Bell className="text-primary w-6 h-6" />
        </button>
      </header>

      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-10">
        {/* Hero */}
        <section>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <h2 className="text-4xl font-display font-black tracking-tight text-primary mb-2">Pay Bills</h2>
            <p className="text-on-surface-variant font-medium">Quickly settle your utilities and services.</p>
          </motion.div>

          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/40 w-5 h-5 pointer-events-none group-focus-within:text-primary transition-colors" />
            <input 
              className="w-full h-16 pl-14 pr-6 rounded-[1.5rem] border-none bg-white shadow-xl shadow-primary/5 focus:ring-2 focus:ring-primary/10 text-on-surface placeholder:text-outline-variant transition-all font-bold text-sm" 
              placeholder="Search billers (e.g., K-Electric, LESCO)"
            />
          </div>
        </section>

        {/* Categories Grid */}
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-6">Categories</h3>
          <div className="grid grid-cols-2 gap-4">
            <CategoryButton 
              icon={Bolt} 
              label="Electricity" 
              desc="Power your home" 
              color="bg-blue-50 text-primary hover:bg-primary hover:text-white" 
            />
            <CategoryButton 
              icon={Droplets} 
              label="Water" 
              desc="Utilities management" 
              color="bg-cyan-50 text-secondary hover:bg-secondary hover:text-white" 
            />
            <CategoryButton 
              icon={Wifi} 
              label="Internet" 
              desc="High-speed data" 
              color="bg-purple-50 text-tertiary hover:bg-tertiary hover:text-white" 
            />
            <CategoryButton 
              icon={Wind} 
              label="Gas" 
              desc="Monthly heating" 
              color="bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white" 
            />
            
            {/* Mobile Postpaid */}
            <motion.button 
              whileTap={{ scale: 0.98 }}
              className="col-span-2 flex items-center p-6 rounded-[2rem] bg-white shadow-xl shadow-primary/5 hover:shadow-2xl transition-all group border border-white"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mr-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Smartphone className="w-6 h-6" />
              </div>
              <div className="flex-1 text-left">
                <span className="font-display font-black text-on-surface block text-lg">Mobile Postpaid</span>
                <span className="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mt-1 block">Cellular networks & broadband</span>
              </div>
              <ChevronRight className="text-on-surface-variant/30 group-hover:translate-x-1 transition-transform w-6 h-6" />
            </motion.button>
          </div>
        </section>

        {/* Popular Billers */}
        <section className="pb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40">Top Billers</h3>
            <button className="text-xs font-black text-primary uppercase tracking-widest">Recent</button>
          </div>
          <div className="space-y-4">
            <BillerItem 
              id="KE" 
              name="K-Electric" 
              type="Electricity • Karachi" 
              color="text-blue-800"
            />
            <BillerItem 
              id="LES" 
              name="LESCO" 
              type="Electricity • Lahore" 
              color="text-emerald-800"
            />
            <BillerItem 
              id="SSGC" 
              name="SSGC" 
              type="Gas • Southern Region" 
              color="text-orange-700"
            />
          </div>
        </section>
      </main>

      {/* FAB */}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        className="fixed right-6 bottom-32 w-16 h-16 rounded-[1.5rem] gradient-primary text-white shadow-2xl flex items-center justify-center z-40"
      >
        <Bookmark className="w-7 h-7" />
      </motion.button>

      <BottomNav />
    </div>
  );
}

function CategoryButton({ icon: Icon, label, desc, color }: any) {
  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-start p-6 rounded-[2rem] bg-white shadow-xl shadow-primary/5 transition-all text-left border border-white group"
    >
      <div className={cn("w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-colors shadow-sm", color)}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="font-display font-black text-on-surface text-lg">{label}</span>
      <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider mt-1">{desc}</span>
    </motion.button>
  );
}

function BillerItem({ id, name, type, color }: any) {
  return (
    <div className="p-5 rounded-[1.5rem] bg-white/50 border border-white/50 backdrop-blur-sm flex items-center justify-between hover:bg-white transition-colors cursor-pointer group shadow-sm">
      <div className="flex items-center gap-5">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-xl shadow-primary/5 flex items-center justify-center overflow-hidden border border-surface-container-low">
          <span className={cn("font-display font-black text-xs uppercase tracking-tighter", color)}>{id}</span>
        </div>
        <div className="space-y-0.5">
          <p className="font-display font-black text-primary leading-tight">{name}</p>
          <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">{type}</p>
        </div>
      </div>
      <PlusCircle className="text-on-surface-variant/20 group-hover:text-primary transition-colors w-7 h-7" />
    </div>
  );
}
