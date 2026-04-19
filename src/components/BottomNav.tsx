import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Wallet, History, Settings, QrCode } from 'lucide-react';
import { cn } from '../lib/utils';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Wallet, label: 'Payments', path: '/pay-bills' },
    { icon: History, label: 'History', path: '/dashboard#' },
    { icon: Settings, label: 'Settings', path: '/dashboard#' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-4 pb-8 pt-3 bg-white/80 backdrop-blur-2xl shadow-[0_-8px_32px_rgba(0,0,0,0.05)] rounded-t-[2.5rem] border-t border-white">
      {navItems.slice(0, 2).map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={cn(
              "flex flex-col items-center justify-center min-w-[64px] transition-all duration-300 active:scale-90",
              isActive ? "text-primary scale-110" : "text-on-surface-variant/50"
            )}
          >
            <item.icon className={cn("w-6 h-6 mb-1", isActive && "fill-primary/10")} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        );
      })}

      {/* Center Scan Button */}
      <button
        onClick={() => navigate('/scan-qr')}
        className="flex flex-col items-center justify-center bg-primary text-white p-4 rounded-[1.5rem] -translate-y-4 shadow-2xl shadow-primary/30 active:scale-90 transition-all"
      >
        <QrCode className="w-8 h-8" />
        <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Scan</span>
      </button>

      {navItems.slice(2).map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={cn(
              "flex flex-col items-center justify-center min-w-[64px] transition-all duration-300 active:scale-90",
              isActive ? "text-primary scale-110" : "text-on-surface-variant/50"
            )}
          >
            <item.icon className={cn("w-6 h-6 mb-1", isActive && "fill-primary/10")} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
