import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';
import LogoHeader from '@/components/auth/LogoHeader';
import { Button } from '@/components/ui/button';

const OTPVerification: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'your email';

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(paste)) return;

    const newOtp = paste.split('').slice(0, 6);
    while (newOtp.length < 6) newOtp.push('');
    setOtp(newOtp);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    console.log('OTP submitted:', code);
    navigate('/reset-password');
  };

  const handleResend = () => {
    setTimer(60);
    console.log('Resend OTP');
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        <LogoHeader />

        {/* Back Button */}
        <Link 
          to="/forgot-password" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-text-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-primary">Verification Code</h2>
          <p className="text-sm text-muted-foreground">
            We've sent a 6-digit code to <span className="font-medium text-text-dark">{email}</span>
          </p>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center gap-3" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-xl font-semibold bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              />
            ))}
          </div>

          <Button
            type="submit"
            disabled={otp.some((d) => !d)}
            className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors disabled:opacity-50"
          >
            Verify Code
          </Button>
        </form>

        {/* Resend */}
        <div className="text-center">
          {timer > 0 ? (
            <p className="text-sm text-muted-foreground">
              Resend code in <span className="font-semibold text-text-dark">{timer}s</span>
            </p>
          ) : (
            <button
              onClick={handleResend}
              className="text-sm text-primary font-semibold hover:underline"
            >
              Resend Code
            </button>
          )}
        </div>
      </div>
    </AuthLayout>
  );
};

export default OTPVerification;
