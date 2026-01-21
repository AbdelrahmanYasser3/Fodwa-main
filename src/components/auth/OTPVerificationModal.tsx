import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LogoHeader from '@/components/auth/LogoHeader';
import { Button } from '@/components/ui/button';

interface OTPVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  onSuccess: () => void;
  email: string;
}

const OTPVerificationModal: React.FC<OTPVerificationModalProps> = ({ 
  isOpen, 
  onClose, 
  onBack, 
  onSuccess, 
  email 
}) => {
  const { t } = useTranslation();
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isOpen && timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer, isOpen]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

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
    onSuccess();
  };

  const handleResend = () => {
    setTimer(60);
    console.log('Resend OTP');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-xl bg-background border border-border rounded-2xl p-8 shadow-2xl animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-primary hover:text-primary-light transition-colors"
        >
          <img src="/close-circle.png" alt="Close" className="w-6 h-6" />
        </button>

        <div className="space-y-6">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3">
            <img src="/fodwa 1.png" alt="FODWA" className="h-12 w-auto" />
            <img src="/Fodwa name 2 1.png" alt="FODWA" className="h-10 w-auto" />
          </div>

          {/* Back Button */}
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-text-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{t('common.back')}</span>
          </button>

          {/* Title */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-primary">{t('auth.otpVerification.title')}</h2>
            <p className="text-sm text-muted-foreground">
              {t('auth.otpVerification.subtitle')} <span className="font-medium text-text-dark">{email}</span>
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
                  className="w-12 h-14 text-center text-xl font-semibold bg-input-background border-2 border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                />
              ))}
            </div>

            {/* Timer and Resend */}
            <div className="text-center">
              {timer > 0 ? (
                <p className="text-sm text-muted-foreground">
                  {t('auth.otpVerification.resendCode')} in <span className="font-medium text-primary">{timer}s</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-sm text-primary font-semibold hover:underline"
                >
                  {t('auth.otpVerification.resendCode')}
                </button>
              )}
            </div>

            <Button
              type="submit"
              disabled={otp.some((d) => !d)}
              className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors disabled:opacity-50"
            >
              {t('auth.otpVerification.verify')}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {t('auth.otpVerification.didntReceive')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OTPVerificationModal;
