import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import OTPScreen from './screens/OTPScreen';
import Dashboard from './screens/Dashboard';
import SendMoneyScreen from './screens/SendMoneyScreen';
import PayBillsScreen from './screens/PayBillsScreen';
import ScanQRScreen from './screens/ScanQRScreen';
import ConfirmPaymentScreen from './screens/ConfirmPaymentScreen';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/otp" element={<OTPScreen />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/send-money" element={<SendMoneyScreen />} />
        <Route path="/pay-bills" element={<PayBillsScreen />} />
        <Route path="/scan-qr" element={<ScanQRScreen />} />
        <Route path="/confirm-payment" element={<ConfirmPaymentScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
