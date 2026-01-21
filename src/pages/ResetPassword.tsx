import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, Check } from 'lucide-react';
import AuthLayout from '@/components/auth/AuthLayout';
import LogoHeader from '@/components/auth/LogoHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const passwordsMatch = password && confirmPassword && password === confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordsMatch) return;
    console.log('Password reset');
    navigate('/login');
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        <LogoHeader />

        {/* Back Button */}
        <Link 
          to="/otp-verification" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-text-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-primary">Reset Password</h2>
          <p className="text-sm text-muted-foreground">
            Create a new password for your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* New Password */}
          <div className="space-y-2">
            <label className="text-base font-medium text-text-dark">New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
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
            <label className="text-base font-medium text-text-dark">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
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
              {passwordsMatch && (
                <div className="absolute right-12 top-1/2 -translate-y-1/2">
                  <Check className="w-5 h-5 text-green-500" />
                </div>
              )}
            </div>
            {confirmPassword && !passwordsMatch && (
              <p className="text-sm text-destructive">Passwords do not match</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={!passwordsMatch}
            className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors disabled:opacity-50"
          >
            Reset Password
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
};

export default ResetPassword;
