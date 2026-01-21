import React, { useState } from 'react';
import { Eye, EyeOff, ArrowLeft, Check, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LogoHeader from '@/components/auth/LogoHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ResetPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  onSuccess: () => void;
}

const ResetPasswordModal: React.FC<ResetPasswordModalProps> = ({ 
  isOpen, 
  onClose, 
  onBack, 
  onSuccess 
}) => {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordsMatch = password && confirmPassword && password === confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordsMatch) return;
    console.log('Password reset');
    onSuccess();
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
            <h2 className="text-lg font-semibold text-primary">{t('auth.resetPassword.title')}</h2>
            <p className="text-sm text-muted-foreground">
              {t('auth.resetPassword.subtitle')}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* New Password */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.resetPassword.newPassword')}</label>
              <div className="relative">
                <img src="/lock1.png" alt="Password" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('auth.resetPassword.newPasswordPlaceholder')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-dark transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.resetPassword.confirmPassword')}</label>
              <div className="relative">
                <img src="/lock1.png" alt="Password" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder={t('auth.resetPassword.confirmPasswordPlaceholder')}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`pl-12 pr-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder ${
                    confirmPassword && !passwordsMatch ? 'border-destructive' : ''
                  } ${passwordsMatch ? 'border-green-500' : ''}`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-dark transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* Password Match Indicator */}
              {confirmPassword && (
                <div className={`flex items-center gap-2 text-sm ${passwordsMatch ? 'text-green-600' : 'text-destructive'}`}>
                  {passwordsMatch ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{t('auth.resetPassword.passwordsMatch')}</span>
                    </>
                  ) : (
                    <>
                      <X className="w-4 h-4" />
                      <span>{t('auth.resetPassword.passwordsDontMatch')}</span>
                    </>
                  )}
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={!passwordsMatch}
              className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors disabled:opacity-50"
            >
              {t('auth.resetPassword.resetPassword')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordModal;
