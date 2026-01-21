import React from 'react';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AuthTabsProps {
  activeTab: 'email' | 'phone';
  onTabChange: (tab: 'email' | 'phone') => void;
}

const AuthTabs: React.FC<AuthTabsProps> = ({ activeTab, onTabChange }) => {
  const { t } = useTranslation();
  return (
    <div className="w-full bg-background-white border border-border rounded-xl p-1 flex">
      <button
        onClick={() => onTabChange('email')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-md ${
          activeTab === 'email'
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : 'text-text-dark'
        }`}
      >
        <img src={activeTab === 'email' ? '/w-sms.png' : '/b-sms.png'} alt="Email" className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
        <span>{t('auth.tabs.email')}</span>
      </button>
      <button
        onClick={() => onTabChange('phone')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-md ${
          activeTab === 'phone'
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : 'text-text-dark'
        }`}
      >
        <Phone className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
        <span>{t('auth.tabs.phone')}</span>
      </button>
    </div>
  );
};

export default AuthTabs;
