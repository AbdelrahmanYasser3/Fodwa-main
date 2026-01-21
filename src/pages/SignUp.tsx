import React, { useState } from 'react';
import { workSpecializationData } from '@/lib/workSpecializationSchema';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, User, Phone, Camera } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PhoneInput } from '@/components/ui/phone-input';

const SignUp: React.FC = () => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [workField, setWorkField] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign up submitted', { fullName, email, phone, password });
  };

  return (
    <div className="min-h-screen bg-background/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-background border border-border rounded-2xl p-8 shadow-xl animate-fade-in relative">
        {/* Close Button */}
        <Link 
          to="/login" 
          className="absolute top-4 right-4 text-primary hover:text-primary-light transition-colors"
        >
          <img src="/close-circle.png" alt="Close" className="w-6 h-6" />
        </Link>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-primary">{t('auth.signup.title')}</h2>
          <p className="text-sm text-muted-foreground">{t('auth.signup.subtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Cover Image & Profile Picture */}
          <div className="relative h-56 rounded-lg overflow-hidden">
            <img 
              src="/Frame 1000008569.png" 
              alt="Cover Photo" 
              className="w-full h-full object-cover"
            />

            {/* Profile Picture */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-secondary border-4 border-background-white overflow-hidden">
                  <img 
                    src="/Avatar.png" 
                    alt="Profile Avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary-light transition-colors"
                >
                  <Camera className="w-4 h-4 text-primary-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Spacer for profile picture */}
          <div className="h-8" />

          {/* Form Fields - Two Column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.signup.fullName')} {t('auth.signup.required')}</label>
              <div className="relative">
                <img src="/profile.png" alt="Profile" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  type="text"
                  placeholder={t('auth.signup.fullNamePlaceholder')}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.signup.email')} {t('auth.signup.required')}</label>
              <div className="relative">
                <img src="/sms.png" alt="Email" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  type="email"
                  placeholder={t('auth.signup.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.signup.phoneNumber')} {t('auth.signup.required')}</label>
              <PhoneInput
                placeholder={t('auth.signup.phonePlaceholder')}
                value={phone}
                onChange={(value) => setPhone(value)}
                className="h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                defaultCountry="SA"
                required
              />
            </div>

            {/* Work Field (Major) */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.signup.generalJob')}</label>
              <select
                value={workField}
                onChange={e => setWorkField(e.target.value)}
                className="w-full h-12 bg-input-background border border-border rounded-lg px-3 text-base text-text-dark"
                required
              >
                <option value="" disabled>{t('auth.signup.generalJobPlaceholder')}</option>
                {/* Replace with real work fields/domains */}
                <option value="Software Engineering">Software Engineering</option>
                <option value="Banking">Banking</option>
                <option value="Healthcare & Medicine">Healthcare & Medicine</option>
                <option value="Education">Education</option>
                <option value="Marketing & Advertising">Marketing & Advertising</option>
                <option value="Law & Legal Services">Law & Legal Services</option>
                <option value="Retail & Sales">Retail & Sales</option>
                <option value="Hospitality & Tourism">Hospitality & Tourism</option>
                <option value="Engineering">Engineering</option>
                <option value="Sciences (Academic & Applied)">Sciences (Academic & Applied)</option>
                <option value="Politics & Government">Politics & Government</option>
                <option value="Security & Defense">Security & Defense</option>
                <option value="Consulting">Consulting</option>
                <option value="Investment & Entrepreneurship (Business World)">Investment & Entrepreneurship (Business World)</option>
                <option value="Manual Trades & Craftsmanship">Manual Trades & Craftsmanship</option>
                <option value="Service Industry">Service Industry</option>
                <option value="General/Unskilled">General/Unskilled</option>
                <option value="Arts & Entertainment">Arts & Entertainment</option>
                <option value="Media & Journalism">Media & Journalism</option>
                <option value="Agriculture & Farming">Agriculture & Farming</option>
                <option value="Transportation & Logistics">Transportation & Logistics</option>
                <option value="Manufacturing & Production">Manufacturing & Production</option>
                <option value="Social Services & Nonprofit">Social Services & Nonprofit</option>
                <option value="Environment & Sustainability">Environment & Sustainability</option>
                <option value="Real Estate & Property">Real Estate & Property</option>
                <option value="Fashion & Design">Fashion & Design</option>
              </select>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">{t('auth.signup.password')} {t('auth.signup.required')}</label>
              <div className="relative">
                <img src="/lock1.png" alt="Password" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('auth.signup.passwordPlaceholder')}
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
          </div>

          {/* Sign Up Button */}
          <Button
            type="submit"
            className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors"
          >
            {t('auth.signup.createAccount')}
          </Button>

          {/* Login Link */}
          <p className="text-center text-base text-text-dark">
            {t('auth.signup.haveAccount')}{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              {t('auth.signup.login')}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
