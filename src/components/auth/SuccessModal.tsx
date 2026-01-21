import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, onLogin }) => {
  const { t } = useTranslation();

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
          className="absolute top-6 right-6 text-[#d01131] hover:text-[#d01131]/80 transition-colors"
        >
          <img src="/close-circle.png" alt="Close" className="w-6 h-6" />
        </button>

        <div className="flex flex-col items-center text-center space-y-6 pt-4">
          {/* Hero Image */}
          <img src="/Vector.png" alt="Success" className="w-24 h-24" />

          {/* Title */}
          <h2 className="text-3xl font-bold text-[#d01131]">
            {t('auth.success.title')}
          </h2>

          {/* Subtitle */}
          <h3 className="text-xl font-bold text-text-dark">
            {t('auth.success.subtitle')}
          </h3>

          {/* Body Text */}
          <p className="text-muted-foreground">
            {t('auth.success.message')}
          </p>

          {/* Action Button */}
          <Button
            onClick={onLogin}
            className="w-full bg-[#d01131] hover:bg-primary-light text-white font-semibold py-6 rounded-lg transition-colors"
          >
            {t('auth.success.loginButton')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
