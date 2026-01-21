import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState<'en' | 'ar'>(i18n.language as 'en' | 'ar');

  useEffect(() => {
    // Set document direction based on language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const handleLanguageChange = (lang: 'en' | 'ar') => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* English: Image left, Arabic: Image right */}
      {/* Desktop Language Selector: always top-left */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="hidden lg:flex absolute top-8 left-8 items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-base hover:bg-primary-light transition-colors z-10">
            <span>{language === 'en' ? 'English' : 'العربية'}</span>
            <img src="/arrow-down.png" alt="Dropdown" className="w-5 h-5" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => handleLanguageChange('en')}>
            English
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleLanguageChange('ar')}>
            العربية
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {/* English: Image left, Arabic: Image right */}
      {language === 'en' && (
        <>
          {/* Product Image Side */}
          <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-8">
            {/* Product Image */}
            <div className="w-full max-w-2xl flex items-center justify-center -mt-48">
              <img 
                src="/fodwa-products.png" 
                alt="FODWA Products" 
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
          {/* Vertical Divider */}
          <div className="hidden lg:block w-px bg-primary my-4" />
        </>
      )}

      {/* Auth Form Side */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:px-16">
        {/* Mobile Language Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="lg:hidden absolute top-4 left-4 flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-medium text-sm">
              <span>{language === 'en' ? 'EN' : 'ع'}</span>
              <img src="/arrow-down.png" alt="Dropdown" className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => handleLanguageChange('en')}>
              English
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleLanguageChange('ar')}>
              العربية
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {children}
      </div>

      {language === 'ar' && (
        <>
          {/* Vertical Divider */}
          <div className="hidden lg:block w-px bg-primary my-4" />
          {/* Product Image Side */}
          <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-8">
            {/* Product Image */}
            <div className="w-full max-w-2xl flex items-center justify-center -mt-32">
              <img 
                src="/fodwa-products.png" 
                alt="FODWA Products" 
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AuthLayout;
