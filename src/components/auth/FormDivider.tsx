import React from 'react';
import { useTranslation } from 'react-i18next';

const FormDivider: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="w-full flex items-center gap-4 my-6">
      <div className="flex-1 h-px bg-border-light" />
      <span className="text-text-dark font-medium">{t('auth.social.or')}</span>
      <div className="flex-1 h-px bg-border-light" />
    </div>
  );
};

export default FormDivider;
