import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const ProfileMobileScreen: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 z-50 bg-[#FDFDFD] flex flex-col h-[1100px]" style={{ direction: isRTL ? 'rtl' : 'ltr', textAlign: isRTL ? 'right' : 'left' }}>
      {/* Close button */}
      <button className="absolute left-4 top-4 w-8 h-8 flex items-center justify-center text-[#CE1126] text-lg" onClick={onClose} aria-label="Close profile">
        <img src="/close-circle.png" alt="Close" className="w-6 h-6" />
      </button>
      {/* Profile Image and Name */}
      <div className="flex flex-col items-center mt-12 mb-4">
        <img src="/sidebar-Prof.png" alt="Profile" className="w-20 h-20" />
        <div className="flex items-center gap-2 mt-2" style={isRTL ? { direction: 'ltr', textAlign: 'left' as const } : {}}>
          <img src="/verify.png" alt="Verified" className="w-6 h-6 text-[#CE1126]" />
          <span className="text-sm font-medium text-[#171725]">{t('sidebar.name')}</span>
        </div>
        <div className="text-[#78828A] text-sm mt-1">{t('sidebar.jobTitle')}</div>
      </div>
      {/* Scrollable content for mobile */}
      <div className="flex-1 px-4 pb-4">
        <div className="border-t border-dashed border-[#E0E0E0] my-2"></div>
        <div className="text-[#BFC6CC] text-xs mb-2">{t('sidebar.profileInformation')}</div>
        <div className="flex flex-col gap-2 mb-4">
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/personal.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.personalDetails')}</span></button>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/myOrder.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.myOrder')}</span></button>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/note.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.myBooking')}</span></button>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/myAddress.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.myAddress')}</span></button>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/patMethod.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.paymentMethod')}</span></button>
        </div>
        <div className="border-t border-dashed border-[#E0E0E0] my-2"></div>
        <div className="text-[#BFC6CC] text-xs mb-2 mt-4">{t('sidebar.howToBe')}</div>
        <div className="flex flex-col gap-2 mb-4">
          <button className="flex items-start gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/fav.png" alt="icon" className="w-4 h-4 text-[#CE1126]" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.howToInfluencer')}</span></button>
          <button className="flex items-start gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/seller.png" alt="icon" className="w-4 h-4 text-[#CE1126]" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.howToSeller')}</span></button>
          <button className="flex items-start gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/hotel.png" alt="icon" className="w-4 h-4 text-[#CE1126]" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.howToHotel')}</span></button>
          <button className="flex items-start gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/car.png" alt="icon" className="w-4 h-4 text-[#CE1126]" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.howToTaxi')}</span></button>
          <button className="flex items-start gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/model.png" alt="icon" className="w-4 h-4 text-[#CE1126]" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.howToModel')}</span></button>
          <button className="flex items-start gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/camera.png" alt="icon" className="w-4 h-4 text-[#CE1126]" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.howToPhotographer')}</span></button>
        </div>
        <div className="border-t border-dashed border-[#E0E0E0] my-2"></div>
        <div className="text-[#BFC6CC] text-xs mb-2 mt-4">{t('sidebar.privacy')}</div>
        <div className="flex flex-col gap-2 mb-4">
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0} onClick={() => { navigate('/about'); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }}><img src="/about.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.aboutUs')}</span></button>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0} onClick={() => { navigate('/privacy-policy'); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }}><img src="/policy.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.privacyPolicy')}</span></button>
          <button className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-[#F5F5F5] transition text-left" tabIndex={0}><img src="/help.png" alt="icon" className="w-4 h-4" /><span className="text-[#171725] text-xs font-medium">{t('sidebar.helpSupport')}</span></button>
        </div>
        <div className="flex justify-center mt-8">
          <button className="flex items-center gap-2 w-full py-2 bg-[#F755551F] rounded-lg text-[#F75555] text-xs font-medium justify-center" onClick={() => window.location.href = '/'}>
            <img src="/logOut.png" alt="Logout" className="w-6 h-6" />
            {t('sidebar.logout')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileMobileScreen;
