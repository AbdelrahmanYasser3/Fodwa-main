import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AuthLayout from '@/components/auth/AuthLayout';
import LogoHeader from '@/components/auth/LogoHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const ForgotPassword: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset password for:', email);
    navigate('/otp-verification', { state: { email } });
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        <LogoHeader />

        {/* Back Button */}
        <Link 
          to="/login" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-text-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">{t('auth.forgotPassword.backToLogin')}</span>
        </Link>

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
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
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
          <Link to="/login" className="text-primary font-semibold hover:underline">
            {t('auth.forgotPassword.login')}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
