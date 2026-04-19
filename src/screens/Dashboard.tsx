import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, Eye, Wallet, Send, Receipt, Smartphone, 
  QrCode, Utensils, Zap, ArrowDownLeft, SlidersHorizontal 
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface pb-32">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-white/70 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img 
              src="https://picsum.photos/seed/zain/200/200" 
              className="w-full h-full object-cover" 
              alt="Profile"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Welcome back,</span>
            <span className="font-display font-black text-primary leading-tight">Zain Ahmed</span>
          </div>
        </div>
        
        <span className="absolute left-1/2 -translate-x-1/2 font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary text-lg">
          EasyPay
        </span>

        <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
          <Bell className="text-primary w-6 h-6" />
        </button>
      </header>

      <main className="pt-20 px-6 max-w-2xl mx-auto space-y-8">
        {/* Balance Ledger */}
        <section className="relative group">
          <div className="absolute inset-0 bg-primary opacity-10 blur-3xl transform translate-y-4" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative gradient-primary p-8 rounded-[2.5rem] text-white shadow-2xl overflow-hidden"
          >
            {/* Decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            
            <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-white/70 text-sm font-bold tracking-wide uppercase">Available Balance</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-xl font-display font-bold opacity-60">PKR</span>
                  <h1 className="text-5xl font-display font-black tracking-tight">45,200</h1>
                  <button className="ml-3 opacity-60 hover:opacity-100 transition-opacity">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                <Wallet className="w-6 h-6 fill-white/20" />
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between relative z-10">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-primary-container bg-surface flex items-center justify-center overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-primary-container bg-white flex items-center justify-center">
                  <span className="text-[10px] font-black text-primary">+12</span>
                </div>
              </div>
              
              <div className="inline-flex items-center gap-2 bg-secondary-fixed/20 px-4 py-1.5 rounded-full border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary-fixed shadow-[0_0_10px_rgba(141,245,228,0.8)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary-fixed">
                  Secure Ledger
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Quick Actions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-black text-primary">Quick Actions</h2>
            <button className="text-primary text-sm font-bold uppercase tracking-widest px-2 py-1">View All</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickActionButton 
              icon={Send} 
              label="Send Money" 
              color="primary" 
              onClick={() => navigate('/send-money')} 
            />
            <QuickActionButton 
              icon={Receipt} 
              label="Pay Bills" 
              color="secondary" 
              onClick={() => navigate('/pay-bills')} 
            />
            <QuickActionButton 
              icon={Smartphone} 
              label="Mobile Top-up" 
              color="tertiary" 
            />
            <QuickActionButton 
              icon={QrCode} 
              label="Scan QR" 
              color="orange" 
              onClick={() => navigate('/scan-qr')} 
            />
          </div>
        </section>

        {/* Gold Teaser */}
        <section className="bg-tertiary-container/10 p-2 rounded-[2.5rem] relative overflow-hidden">
          <div className="p-6 bg-white/50 backdrop-blur-md rounded-[2rem] flex items-center gap-6 relative overflow-hidden border border-white/50">
            <div className="flex-1 space-y-2 relative z-10">
              <h3 className="font-display font-black text-xl text-tertiary leading-tight">
                Grow your wealth with Gold
              </h3>
              <p className="text-on-surface-variant text-xs font-semibold">Start investing with just PKR 500.</p>
              <button className="mt-4 px-6 py-2.5 rounded-2xl gradient-tertiary text-white text-xs font-bold uppercase tracking-widest shadow-xl shadow-tertiary/20">
                Learn More
              </button>
            </div>
            <div className="w-24 h-24 relative z-10 transform scale-125 rotate-6">
              <img 
                src="https://picsum.photos/seed/gold/300/300" 
                className="rounded-2xl shadow-2xl" 
                alt="Gold Investment"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>

        {/* Activity */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-display font-black text-primary">Recent Activity</h2>
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
              <SlidersHorizontal className="text-on-surface-variant w-5 h-5" />
            </button>
          </div>
          <div className="space-y-3">
            <ActivityItem 
              icon={Utensils} 
              title="Kitchen Cuisine" 
              date="Today, 2:45 PM" 
              amount="- PKR 2,450" 
              category="Food" 
              isNegative 
            />
            <ActivityItem 
              icon={Zap} 
              title="KElectric Bill" 
              date="Yesterday, 11:20 AM" 
              amount="- PKR 18,200" 
              category="Utilities" 
              isNegative 
            />
            <ActivityItem 
              icon={ArrowDownLeft} 
              title="From Hamza Ali" 
              date="12 Oct, 9:00 PM" 
              amount="+ PKR 5,000" 
              category="Received" 
            />
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

function QuickActionButton({ icon: Icon, label, color, onClick }: any) {
  const colorMap: any = {
    primary: 'bg-primary/5 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    tertiary: 'bg-tertiary/5 text-tertiary',
    orange: 'bg-orange-500/10 text-orange-600',
  };

  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="group flex flex-col items-center justify-center p-6 bg-white rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
    >
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors", colorMap[color])}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-[10px] font-bold text-on-surface-variant tracking-tighter uppercase">{label}</span>
    </motion.button>
  );
}

function ActivityItem({ icon: Icon, title, date, amount, category, isNegative }: any) {
  return (
    <div className="flex items-center p-4 bg-white rounded-[1.5rem] hover:bg-surface-container-low transition-all cursor-pointer border border-white/50">
      <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center text-primary">
        <Icon className="w-5 h-5" />
      </div>
      <div className="ml-4 flex-1">
        <p className="font-bold text-on-surface text-sm">{title}</p>
        <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-wider">{date}</p>
      </div>
      <div className="text-right">
        <p className={cn("font-display font-black text-sm", isNegative ? "text-error" : "text-secondary")}>
          {amount}
        </p>
        <p className="text-[10px] text-secondary font-black uppercase tracking-widest">{category}</p>
      </div>
    </div>
  );
}
