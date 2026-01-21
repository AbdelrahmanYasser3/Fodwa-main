import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AuthLayout from '@/components/auth/AuthLayout';
import AuthTabs from '@/components/auth/AuthTabs';
import LogoHeader from '@/components/auth/LogoHeader';
import FormDivider from '@/components/auth/FormDivider';
import SocialLoginButtons from '@/components/auth/SocialLoginButtons';
import SignUpModal from '@/components/auth/SignUpModal';
import ForgotPasswordModal from '@/components/auth/ForgotPasswordModal';
import OTPVerificationModal from '@/components/auth/OTPVerificationModal';
import ResetPasswordModal from '@/components/auth/ResetPasswordModal';
import SuccessModal from '@/components/auth/SuccessModal';
import { Input } from '@/components/ui/input';
import authService from '@/api/authService';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { PhoneInput } from '@/components/ui/phone-input';
import { Country } from '@/lib/countries';

const Login: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'email' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // call API
      const res = await authService.login({ email, password });
      const token = res?.token || res?.accessToken || res?.data?.token || res?.data?.accessToken;
      if (token) {
        localStorage.setItem('token', token);
      }
      navigate('/home');
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } catch (err: any) {
      // show minimal error feedback
      // eslint-disable-next-line no-console
      console.error('Login error', err);
      alert(err?.message || 'Login failed');
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        <LogoHeader />

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-primary">{t('auth.login.title')}</h2>
          <p className="text-sm text-muted-foreground">{t('auth.login.subtitle')}</p>
        </div>

        {/* Tabs */}
        <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === 'email' ? (
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.login.email')}</label>
              <div className="relative group">
                <img src="/sms.png" alt="Email" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform duration-200 group-hover:scale-110 group-hover:brightness-125" />
                <Input
                  type="email"
                  placeholder={t('auth.login.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder transition-colors duration-200 group-hover:border-primary group-hover:bg-primary/5"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.login.phoneNumber')}</label>
              <PhoneInput
                placeholder={t('auth.login.phonePlaceholder')}
                value={phone}
                onChange={(value) => setPhone(value)}
                className="h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                defaultCountry="SA"
                required
              />
            </div>
          )}

          {/* Password */}
          <div className="space-y-2">
            <label className="text-base font-medium text-text-dark">{t('auth.login.password')}</label>
            <div className="relative group">
              <img src="/lock1.png" alt="Password" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform duration-200 group-hover:scale-110 group-hover:brightness-125" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder={t('auth.login.passwordPlaceholder')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 pr-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder transition-colors duration-200 group-hover:border-primary group-hover:bg-primary/5"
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

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                className="border-primary data-[state=checked]:bg-primary"
              />
              <label htmlFor="remember" className="text-sm text-text-dark cursor-pointer">
                {t('auth.login.rememberMe')}
              </label>
            </div>
            <button 
              type="button"
              onClick={() => setShowForgotPasswordModal(true)}
              className="text-sm text-destructive hover:underline"
            >
              {t('auth.login.forgotPassword')}
            </button>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-md"
          >
            {t('auth.login.loginButton')}
          </Button>
        </form>

        <FormDivider />

        <SocialLoginButtons />

        {/* Sign Up Link */}
        <p className="text-center text-base text-text-dark">
          {t('auth.login.noAccount')}{' '}
          <button 
            onClick={() => setShowSignUpModal(true)}
            className="text-primary font-semibold hover:underline"
          >
            {t('auth.login.signUp')}
          </button>
        </p>
      </div>

      {/* Sign Up Modal */}
      <SignUpModal isOpen={showSignUpModal} onClose={() => setShowSignUpModal(false)} />
      
      {/* Forgot Password Modal */}
      <ForgotPasswordModal 
        isOpen={showForgotPasswordModal} 
        onClose={() => setShowForgotPasswordModal(false)}
        onSuccess={(email) => {
          setResetEmail(email);
          setShowForgotPasswordModal(false);
          setShowOTPModal(true);
        }}
      />
      
      {/* OTP Verification Modal */}
      <OTPVerificationModal 
        isOpen={showOTPModal} 
        onClose={() => setShowOTPModal(false)}
        onBack={() => {
          setShowOTPModal(false);
          setShowForgotPasswordModal(true);
        }}
        onSuccess={() => {
          setShowOTPModal(false);
          setShowResetPasswordModal(true);
        }}
        email={resetEmail}
      />
      
      {/* Reset Password Modal */}
      <ResetPasswordModal 
        isOpen={showResetPasswordModal} 
        onClose={() => setShowResetPasswordModal(false)}
        onBack={() => {
          setShowResetPasswordModal(false);
          setShowOTPModal(true);
        }}
        onSuccess={() => {
          setShowResetPasswordModal(false);
          setShowSuccessModal(true);
        }}
      />
      
      {/* Success Modal */}
      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={() => setShowSuccessModal(false)}
        onLogin={() => {
          setShowSuccessModal(false);
          // User is already on login page, could clear form fields here
        }}
      />
    </AuthLayout>
  );
};

export default Login;
