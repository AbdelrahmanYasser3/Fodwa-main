import React from "react";
import Layout from "../components/Layout";
import styles from "./About.module.css";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  const rtlListProps = isRTL ? { dir: 'rtl', style: { textAlign: 'right' as const } } : {};
  return (
    <Layout>
      <div className={styles.AboutPage} style={{ paddingTop: '15rem', paddingBottom: '22rem' }}>
        {/* Breadcrumb */}
        <div className="w-full max-w-7xl flex items-center gap-2 text-sm mb-4 px-1">
          <a href="/home" className="text-[#CE1126] font-medium hover:underline">{t('about.breadcrumbHome')}</a>
          <img src="/arrow-right.png" alt=">" className="w-4 h-4" />
          <a href="/privacy-policy" className="text-[#78828A] font-medium hover:underline">{t('privacy.title')}</a>
        </div>
        {/* Top Section */}
        <section className={styles.AboutTop}>
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <img src="/policy-red.png" alt={t('privacy.iconAlt')} style={{ width: '5rem', height: '5rem', marginBottom: '1rem' }} />
          </div>
          <h1 style={{ color: '#ce1126', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem', textAlign: 'center' }}>{t('privacy.title')}</h1>
          <div style={{ color: '#ce1126', fontSize: '1.25rem', marginBottom: '0.25rem', textAlign: 'center' }}>{t('privacy.subtitle')}</div>
          <div style={{ color: '#ce1126', fontSize: '1rem', textAlign: 'center' }}>{t('privacy.lastUpdated')}</div>
        </section>
        <div className={styles.AboutDivider} aria-hidden="true"></div>
        {/* Main Content Section */}
        <section className={styles.AboutBottom}>
          {/* Each section below should be replaced with translation keys and content */}
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section1Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section1Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section1List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section2Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section2Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section2List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section3Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section3Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section3List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section4Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section4Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section4List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section5Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section5Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section5List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section6Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section6Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section6List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section7Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section7Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section7List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section8Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section8Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section8List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('privacy.section9Title')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('privacy.section9Subtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              {(t('privacy.section9List', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          {/* Add more sections as needed, following the same pattern */}
        </section>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;
