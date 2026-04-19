import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Bell, Search, Smartphone, Landmark, IdCard, 
  Plus, CheckCircle2, ChevronRight 
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { cn } from '../lib/utils';

export default function SendMoneyScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface pb-32">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-white/70 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container-low transition-colors"
          >
            <ChevronLeft className="text-primary w-6 h-6" />
          </button>
          <h1 className="font-display font-black text-xl tracking-tight text-primary">Send Money</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <Bell className="text-primary w-6 h-6" />
          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary-container">
            <img src="https://picsum.photos/seed/zain/100/100" className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      <main className="pt-20 px-6 max-w-2xl mx-auto space-y-10">
        {/* Search & Methods */}
        <section className="space-y-8">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5 pointer-events-none group-focus-within:text-primary transition-colors" />
            <input 
              className="w-full bg-white border-none rounded-2xl py-5 pl-12 pr-4 focus:ring-2 focus:ring-primary/10 text-on-surface placeholder:text-on-surface-variant/40 font-bold text-sm shadow-sm"
              placeholder="Search name, phone or bank"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <MethodButton icon={Smartphone} label="Phone" active />
            <MethodButton icon={Landmark} label="Bank" />
            <MethodButton icon={IdCard} label="CNIC" />
          </div>
        </section>

        {/* Frequent Recipients */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Frequent</h2>
            <button className="text-xs font-black text-primary uppercase tracking-widest">View All</button>
          </div>
          
          <div className="flex gap-6 overflow-x-auto no-scrollbar -mx-2 px-2 pb-4">
            {/* Add New */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <button className="w-16 h-16 rounded-full border-2 border-dashed border-outline-variant flex items-center justify-center text-outline-variant hover:border-primary hover:text-primary transition-colors active:scale-90">
                <Plus className="w-8 h-8" />
              </button>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">New</span>
            </div>

            {/* Recipients */}
            {[
              { name: 'Ayesha', id: 'ayesha', verified: true },
              { name: 'Bilal', id: 'bilal' },
              { name: 'Zainab', id: 'zainab' },
              { name: 'Omar', id: 'omar' },
              { name: 'Sara', id: 'sara' },
            ].map((persona) => (
              <div key={persona.id} className="flex-shrink-0 flex flex-col items-center gap-3 group cursor-pointer active:scale-95 transition-transform" onClick={() => navigate('/confirm-payment')}>
                <div className="relative">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-xl transition-transform group-hover:scale-105">
                    <img src={`https://picsum.photos/seed/${persona.id}/200/200`} className="w-full h-full object-cover" alt={persona.name} referrerPolicy="no-referrer" />
                  </div>
                  {persona.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full border-2 border-white flex items-center justify-center shadow-lg">
                      <CheckCircle2 className="text-white w-4 h-4 fill-white/10" />
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-black text-on-surface tracking-wide uppercase">{persona.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* contacts list */}
        <section className="space-y-6">
          <h2 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">All Contacts</h2>
          
          <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5 border border-white">
            <ContactGroup letter="A" contacts={[
              { name: 'Ahmed Ali', phone: '0300 • 1234567', icon: 'AA' },
              { name: 'Asma Sheikh', phone: '0345 • 9876543', icon: 'AS' },
            ]} onSelect={() => navigate('/confirm-payment')} />
            
            <ContactGroup letter="B" contacts={[
              { name: 'Babar Khan', phone: 'Standard Chartered • 9901', icon: 'BK', verified: true },
            ]} onSelect={() => navigate('/confirm-payment')} />
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

function MethodButton({ icon: Icon, label, active }: any) {
  return (
    <button className={cn(
      "flex flex-col items-center justify-center p-6 rounded-[2rem] shadow-sm border transition-all active:scale-95 group",
      active 
        ? "bg-primary text-white border-primary shadow-xl shadow-primary/20" 
        : "bg-white border-white/40 hover:border-primary/20"
    )}>
      <div className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
        active ? "bg-white/10" : "bg-primary/5 text-primary"
      )}>
        <Icon className="w-6 h-6" />
      </div>
      <span className={cn("text-[10px] font-black uppercase tracking-widest", active ? "text-white" : "text-on-surface-variant")}>
        {label}
      </span>
    </button>
  );
}

function ContactGroup({ letter, contacts, onSelect }: any) {
  return (
    <div>
      <div className="px-8 py-4 bg-surface-container-low text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">
        {letter}
      </div>
      <div className="divide-y divide-surface-container-low/50">
        {contacts.map((contact: any) => (
          <div 
            key={contact.name} 
            onClick={onSelect}
            className="flex items-center justify-between p-6 hover:bg-surface-container-low transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black text-lg">
                {contact.icon}
              </div>
              <div className="space-y-1">
                <p className="font-display font-black text-on-surface">{contact.name}</p>
                <p className="text-[10px] font-bold text-on-surface-variant/60 tracking-wider uppercase">{contact.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {contact.verified && (
                <span className="px-3 py-1.5 bg-secondary-container/20 text-on-secondary-container text-[8px] font-black rounded-full uppercase tracking-tighter border border-secondary-container/10">
                  Verified
                </span>
              )}
              <ChevronRight className="text-on-surface-variant/30 group-hover:text-primary transition-colors w-5 h-5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
