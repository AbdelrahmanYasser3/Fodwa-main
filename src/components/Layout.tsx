import ReactCountryFlag from "react-country-flag";
import React from "react";
import ProfileSidebar from "./ProfileSidebar";
import ProfileMobileScreen from "./ProfileMobileScreen";
import { useTranslation } from "react-i18next";
import { countries, Country } from "../lib/countries";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';


const Layout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = React.useState(false);
  const [showMobileProfile, setShowMobileProfile] = React.useState(false);
  const sidebarRef = React.useRef<HTMLDivElement>(null);
  const { t, i18n } = useTranslation();
  const [lang, setLang] = React.useState(i18n.language === 'ar' ? 'ar' : 'en');
  const [country, setCountry] = React.useState('Country');
  const [showCountryDropdown, setShowCountryDropdown] = React.useState(false);
  const [filteredCountries, setFilteredCountries] = React.useState<Country[] | null>(null);
  const countryDropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!showSidebar) return;
    function handleClick(e: MouseEvent) {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setShowSidebar(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showSidebar]);
  // Detect mobile view
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const handleProfileClick = () => {
    if (isMobile) {
      setShowMobileProfile(true);
    } else {
      setShowSidebar(true);
    }
  };
  const handleMobileProfileClose = () => setShowMobileProfile(false);
  const handleSidebarClose = () => setShowSidebar(false);
  React.useEffect(() => {
    if (!showCountryDropdown) return;
    function handleClick(e: MouseEvent) {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setShowCountryDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showCountryDropdown]);
  const handleLangChange = (lng: 'en' | 'ar') => {
    setLang(lng);
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };
  const handleCountrySelect = (name: string) => {
    setCountry(name);
    setShowCountryDropdown(false);
    setFilteredCountries(null);
  };
  const isRTL = i18n.dir() === 'rtl';
  const rtlListProps = isRTL ? { dir: 'rtl', style: { textAlign: 'right' as const } } : {};
  return (
    <div className="relative w-full min-h-screen bg-[#F5F5F5] mx-auto flex flex-col">
      {/* Header */}
      <header className="absolute bg-white z-10 w-full left-1/2 -translate-x-1/2 h-[125px] md:h-[104px]" dir="ltr">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-8 px-2 md:px-8 lg:px-9 py-2 md:py-6 w-full max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 min-w-0 mr-2 md:mr-2 justify-between md:justify-start w-full md:w-auto order-1 md:order-none">
            <div className="flex items-center min-w-[80px] md:min-w-[105px]" style={{width: '105px'}}>
              <img
                src="/fodwa 1.png"
                alt="FODWA icon"
                style={{ height: '28px', cursor: 'pointer', marginRight: '6px' }}
                onClick={() => { navigate('/home'); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }}
              />
              <img
                src="/Fodwa name 2 1.png"
                alt="FODWA"
                style={{ height: '28px', cursor: 'pointer' }}
                onClick={() => { navigate('/home'); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }}
              />
            </div>
            <div className="flex md:hidden items-center gap-2">
              <button className="text-[#CE1126] flex items-center justify-center p-1 rounded-full transition">
                <img src="/Love.png" alt="Love" className="w-[1.625rem] h-[1.625rem] min-w-[1.625rem] min-h-[1.625rem]" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
              </button>
              <button className="relative flex items-center justify-center p-1 rounded-full transition">
                <img src="/shopping-cart.png" alt="Cart" className="w-[1.625rem] h-[1.625rem] min-w-[1.625rem] min-h-[1.625rem]" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-[#CE1126] text-white text-xs rounded-full flex items-center justify-center">1</span>
              </button>
              <button className="relative flex items-center justify-center p-1 rounded-full transition">
                <img src="/message.png" alt="Message" className="w-[1.625rem] h-[1.625rem] min-w-[1.625rem] min-h-[1.625rem]" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-[#CE1126] text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <button className="relative flex items-center justify-center p-1 rounded-full transition">
                <img src="/nav.png" alt="Nav" className="w-[1.625rem] h-[1.625rem] min-w-[1.625rem] min-h-[1.625rem]" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-[#CE1126] text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <button className="flex items-center justify-center" onClick={handleProfileClick}><img src="/ProImg.png" alt="Profile" className="w-[2.875rem] h-[2.875rem] min-w-[2.875rem] min-h-[2.875rem] rounded-full border-[#D1D5DB] object-cover" style={{width: '2.875rem', height: '2.875rem', minWidth: '2.875rem', minHeight: '2.875rem'}} /></button>
              {showMobileProfile && (
                <ProfileMobileScreen onClose={handleMobileProfileClose} />
              )}
            </div>
          </div>
          <div className="hidden md:flex justify-center w-auto order-2 md:order-none relative">
            <button
              className="flex items-center gap-1 px-0 md:px-0 py-0 text-xs md:text-base bg-transparent min-w-[130px] transition-colors outline-none border-none shadow-none hover:bg-transparent active:bg-transparent focus:bg-transparent"
              onClick={() => setShowCountryDropdown((v) => !v)}
              type="button"
            >
              {/* Show SVG flag for selected country if found */}
              {(() => {
                const selected = countries.find(c => c.name === country);
                return selected ? (
                  <ReactCountryFlag
                    countryCode={selected.code}
                    svg
                    style={{ width: 24, height: 16, marginRight: 4, borderRadius: 2, objectFit: 'cover', display: 'inline-block', verticalAlign: 'middle' }}
                  />
                ) : (
                  <img src="/Loc.png" alt="Country" className="w-[24px] h-[24px]" />
                );
              })()}
              <span className="truncate max-w-[80px] md:max-w-[90px] font-bold" style={{ marginLeft: '5px', fontWeight: 500 }}>
                {country === 'Country' ? t('auth.signup.country') : country}
              </span>
              <img src="/red-arrow-down.png" alt="Arrow Down" className="w-7 h-7" style={{marginLeft: '5px'}} />
            </button>
            {showCountryDropdown && (
              <div ref={countryDropdownRef} className="absolute left-0 right-0 top-full z-20 bg-white border border-[#E1E6EA] rounded-lg shadow max-h-60 overflow-y-auto mt-1" style={{ minWidth: 120, width: 160 }}>
                <div className="relative">
                  <input
                    type="text"
                    placeholder={t('auth.signup.layoutCountryPlaceholder')}
                    className="w-full pl-10 pr-3 py-2 border-b border-[#E1E6EA] text-xs outline-none"
                    onChange={e => {
                      const val = e.target.value.toLowerCase();
                      setFilteredCountries(
                        countries.filter(c => c.name.toLowerCase().includes(val))
                      );
                    }}
                  />
                  <img src="/SearchW.png" alt="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70" />
                </div>
                <div className="max-h-48 overflow-y-auto">
                  {(filteredCountries || countries).map((c) => (
                    <button
                      key={c.code}
                      className="w-full text-left px-4 py-2 hover:bg-[#F5F5F5] text-xs md:text-base flex items-center gap-2"
                      onClick={() => handleCountrySelect(c.name)}
                    >
                      <ReactCountryFlag
                        countryCode={c.code}
                        svg
                        style={{ width: 20, height: 14, marginRight: 8, borderRadius: 2, objectFit: 'cover', display: 'inline-block', verticalAlign: 'middle' }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col md:flex-row flex-1 items-center md:justify-end gap-2 md:gap-3 w-full max-h-[220px] overflow-y-auto md:max-h-none order-3 md:order-none">
            <div className="flex flex-row md:flex-col w-full md:w-auto gap-2 md:gap-3 items-center md:items-stretch">
                <div className="flex items-center h-[48px] border border-gray-300 md:border-[#CE1126] rounded-lg bg-white px-2 min-w-0 w-full md:w-[320px] lg:w-[464px] max-w-full mt-0 md:mt-0"
                  style={{marginLeft: '0px', marginRight: '0px', maxWidth: '100%', minWidth: '120px'}}>
                <div className="flex items-center justify-center bg-white rounded-lg border-0 md:border md:border-[#ECECEC] h-[32px] w-[32px]" style={{ marginLeft: '8px' }}>
                  <img src="/SearchW.png" alt="Search" className="w-[24px] h-[24px]" />
                </div>
                <input
                  className="flex-1 mx-2 text-xs md:text-base font-medium text-[#9CA3AF] bg-transparent border-none outline-none placeholder-[#9CA3AF] h-full min-w-0"
                  placeholder={t('home.searchPlaceholder')}
                  style={{ fontFamily: 'Inter, sans-serif', minWidth: '80px', maxWidth: '100%' }}
                  {...rtlListProps}
                />
                <button className="hidden md:flex bg-white border border-[#ECECEC] rounded-lg text-xs md:text-base font-medium text-[#171725] items-center justify-center px-2 md:px-4 h-8 transition hover:bg-[#F5F5F5]" style={{ fontFamily: 'Inter, sans-serif' , marginRight: '8px' }}>
                  {t('home.searchButton')}
                </button>
              </div>
                  <button
                    className="flex md:hidden items-center justify-center px-4 py-2 bg-[#CE1126] text-white font-bold text-base rounded-lg"
                    style={{ height: '48px', width: '136px', borderRadius: '6px', fontSize: '1rem' }}
                  >
                    {t('home.post')}
                  </button>
            </div>
            <div className="hidden md:flex items-center gap-1 md:gap-2 ml-0">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 bg-[#CE1126] text-white px-4 py-2 rounded-lg text-base font-medium" style={{width: '110px', height: '48px', marginLeft: '4px', marginRight: '0px'}}>
                    <span style={{fontSize: '1rem', width: '100%', textAlign: 'center', display: 'inline-block'}}>{lang === 'en' ? 'English' : 'العربية'}</span>
                    <img src="/arrow-down.png" alt="Dropdown" className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem onClick={() => handleLangChange('en')}>English</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleLangChange('ar')}>العربية</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <button className="text-[#CE1126] flex items-center justify-center p-1 hover:bg-[#f5f5f5] rounded-full transition">
                <img src="/Love.png" alt="Love" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
              </button>
              <button className="relative flex items-center justify-center p-1 hover:bg-[#f5f5f5] rounded-full transition">
                <img src="/shopping-cart.png" alt="Cart" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-[#CE1126] text-white text-xs rounded-full flex items-center justify-center">1</span>
              </button>
              <button className="relative flex items-center justify-center p-1 hover:bg-[#f5f5f5] rounded-full transition">
                <img src="/message.png" alt="Message" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-[#CE1126] text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <button className="relative flex items-center justify-center p-1 hover:bg-[#f5f5f5] rounded-full transition">
                <img src="/nav.png" alt="Nav" style={{width: '1.625rem', height: '1.625rem', minWidth: '1.625rem', minHeight: '1.625rem'}} />
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-[#CE1126] text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <button className="flex items-center justify-center ml-2" onClick={handleProfileClick}>
                <img src="/ProImg.png" alt="Profile" className="rounded-full object-cover" style={{width: '2.875rem', height: '2.875rem', minWidth: '2.875rem', minHeight: '2.875rem'}} />
              </button>
              <div ref={sidebarRef} className={showSidebar ? 'z-50 fixed top-0 right-0 h-full' : ''}>
                <ProfileSidebar show={showSidebar} onClose={handleSidebarClose} />
              </div>
              <button className="px-4 md:px-10 py-2 bg-[#CE1126] text-white font-bold" style={{height: '48px', width: '136px', borderRadius: '6px', fontSize: '1rem'}}>{t('home.post')}</button>
            </div>
          </div>
        </div>
        <div className="w-full z-0">
          {/* Under Navbar Gradient and Card */}
          <div
            className="hidden sm:block relative w-full"
            style={{ height: '118px', background: '#111315', overflow: 'visible' }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, #1A1315 0%, #B00D10 16%, #FC0A0E 21.5%, #E70B0F 25%, #5B1013 47%, #221214 59.5%, #111315 73%, #111315 100%)',
                zIndex: 1,
              }}
            />
            <div
              className="hidden sm:block absolute left-2 right-2 sm:left-8 sm:right-8"
              style={{
                top: '28px',
                bottom: '0px',
                background: '#fff',
                borderTopLeftRadius: '32px',
                borderTopRightRadius: '32px',
                boxShadow: '0 -1px 0 rgba(0,0,0,0.08)',
                zIndex: 2,
              }}
            />
          </div>
        </div>
      </header>
      <div className="flex-1 flex flex-col" style={{marginTop: '-8px'}}>
        {children}
      </div>
      {/* Footer (hidden on mobile) */}
      <footer
        className="hidden md:block absolute w-full h-auto min-h-[250px] md:h-[323px] left-1/2 -translate-x-1/2 bottom-0 bg-[#111315]"
        {...rtlListProps}
      >
        <div className="flex flex-col md:flex-row justify-between px-4 md:px-20 pt-8 pb-8 gap-6 md:gap-0">
          <div>
            <div className="text-[#CE1126] text-2xl md:text-3xl font-bold mb-4 pt-2 md:pt-6">FODWA</div>
            <div className="flex gap-2 md:gap-4">
              <button className="bg-white rounded-full p-2"><img src="/Face.png" alt="Facebook" className="w-5 h-5 md:w-6 md:h-6" /></button>
              <button className="bg-white rounded-full p-2"><img src="/Insta.png" alt="Instagram" className="w-5 h-5 md:w-6 md:h-6" /></button>
              <button className="bg-[#CE1126] rounded-full p-2 flex items-center justify-center"><img src="/LinkedIn.png" alt="LinkedIn" className="w-5 h-5 md:w-6 md:h-6" /></button>
            </div>
          </div>
          <div>
            <div className="text-[#CE1126] text-base md:text-lg font-semibold mb-2">{t('home.shopMarketsTitle')}</div>
            <div className="flex flex-col space-y-1">
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.usedProducts')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.freeProducts')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.cars')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.realEstate')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.hotels')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.taxi')}</button>
            </div>
          </div>
          <div>
            <div className="text-[#CE1126] text-base md:text-lg font-semibold mb-2">FODWA</div>
            <div className="flex flex-col space-y-1">
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps} onClick={() => { navigate('/about'); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }}>{t('home.aboutUs')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.callUs')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.faq')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps} onClick={() => { navigate('/privacy-policy'); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }}>{t('home.privacyPolicy')}</button>
              <button className="w-full text-left bg-transparent text-white text-xs md:text-base py-0 px-0" {...rtlListProps}>{t('home.termsConditions')}</button>
            </div>
          </div>
          <div>
            <div className="text-[#CE1126] text-base md:text-lg font-semibold mb-2 pt-2 md:pt-6">{t('home.subscribeTitle')}</div>
            <div className="text-white mb-2 pt-2 md:pt-4">{t('home.email')}</div>
            <div className="flex flex-col sm:flex-row bg-white rounded-lg p-2 mb-2 items-stretch gap-2 w-full max-w-md">
              <div className="flex items-center w-full">
                <img src="/g-sms.png" alt="Email" className="w-5 h-5 md:w-6 md:h-6" />
                <input className="flex-1 outline-none text-black text-xs md:text-base px-2 py-2 rounded-lg w-full" placeholder="example@gmail.com" />
              </div>
              <button className="w-full sm:w-auto px-2 md:px-4 py-2 bg-[#CE1126] text-white font-semibold rounded-lg whitespace-nowrap text-xs md:text-base">{t('home.subscription')}</button>
            </div>
          </div>
        </div>
        <hr className="border-t border-white opacity-60 mx-0 mb-4" />
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-20 text-white text-xs gap-2 md:gap-0">
          <span className="font-bold text-base md:text-lg">FODWA</span>
          <span className="text-xs md:text-base">{t('home.copyright')}</span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
