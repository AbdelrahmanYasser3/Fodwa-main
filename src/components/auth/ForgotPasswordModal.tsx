import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LogoHeader from '@/components/auth/LogoHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string) => void;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset password for:', email);
    onSuccess(email);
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
            onClick={onClose}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-text-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{t('auth.forgotPassword.backToLogin')}</span>
          </button>

          {/* Title */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-primary">{t('auth.forgotPassword.title')}</h2>
            <p className="text-sm text-muted-foreground">
              {t('auth.forgotPassword.subtitle')}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.forgotPassword.email')}</label>
              <div className="relative">
                <img src="/sms.png" alt="Email" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  type="email"
                  placeholder={t('auth.forgotPassword.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors"
            >
              {t('auth.forgotPassword.sendResetCode')}
            </Button>
          </form>

          {/* Back to Login Link */}
          <p className="text-center text-base text-text-dark">
            {t('auth.forgotPassword.rememberPassword')}{' '}
            <button 
              onClick={onClose}
              className="text-primary font-semibold hover:underline"
            >
              {t('auth.forgotPassword.login')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
