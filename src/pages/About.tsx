import React from "react";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";
import styles from "./About.module.css";
import { useTranslation } from "react-i18next";


const About = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';
  const rtlListProps = isRTL ? { dir: 'rtl', style: { textAlign: 'right' as const } } : {};
  return (
    <Layout>
      <div className={styles.AboutPage} style={{ paddingTop: '15rem', paddingBottom: '22rem' }}>
        {/* Breadcrumb */}
        <div className="w-full max-w-7xl flex items-center gap-2 text-sm mb-4 px-1">
          <Link to="/home" className="text-[#CE1126] font-medium hover:underline">{t('about.breadcrumbHome')}</Link>
          <img src="/arrow-right.png" alt=">" className="w-4 h-4" />
          <Link to="/about" className="text-[#78828A] font-medium hover:underline">{t('about.breadcrumbAbout')}</Link>
        </div>
        <section className={styles.AboutTop}>
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <img src="/info-circle-red.png" alt={t('about.iconAlt')} style={{ width: '5rem', height: '5rem', marginBottom: '1rem' }} />
          </div>
          <h1 style={{ color: '#ce1126', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{t('about.title')}</h1>
          <div style={{ color: '#ce1126', fontSize: '1.25rem', marginBottom: '0.25rem' }}>{t('about.subtitle')}</div>
          <div style={{ color: '#ce1126', fontSize: '1rem' }}>{t('about.established')}</div>
        </section>
        <div className={styles.AboutDivider} aria-hidden="true"></div>
        <section className={styles.AboutBottom}>
          {/* Our Story */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.ourStoryTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.ourStorySubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.ourStoryList.0')}</li>
              <li>{t('about.ourStoryList.1')}</li>
              <li>{t('about.ourStoryList.2')}</li>
              <li>{t('about.ourStoryList.3')}</li>
            </ul>
          </section>
          {/* Our Mission */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.ourMissionTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.ourMissionSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.ourMissionList.0')}</li>
              <li>{t('about.ourMissionList.1')}</li>
              <li>{t('about.ourMissionList.2')}</li>
              <li>{t('about.ourMissionList.3')}</li>
            </ul>
          </section>
          {/* Our Values */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.ourValuesTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.ourValuesSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.ourValuesList.0')}</li>
              <li>{t('about.ourValuesList.1')}</li>
              <li>{t('about.ourValuesList.2')}</li>
              <li>{t('about.ourValuesList.3')}</li>
            </ul>
          </section>
          {/* What We Do */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.whatWeDoTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.whatWeDoSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.whatWeDoList.0')}</li>
              <li>{t('about.whatWeDoList.1')}</li>
              <li>{t('about.whatWeDoList.2')}</li>
              <li>{t('about.whatWeDoList.3')}</li>
            </ul>
          </section>
          {/* Our Team */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.ourTeamTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.ourTeamSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.ourTeamList.0')}</li>
              <li>{t('about.ourTeamList.1')}</li>
              <li>{t('about.ourTeamList.2')}</li>
              <li>{t('about.ourTeamList.3')}</li>
            </ul>
          </section>
          {/* Our Approach */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.ourApproachTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.ourApproachSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.ourApproachList.0')}</li>
              <li>{t('about.ourApproachList.1')}</li>
              <li>{t('about.ourApproachList.2')}</li>
              <li>{t('about.ourApproachList.3')}</li>
            </ul>
          </section>
          {/* Partnerships */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.partnershipsTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.partnershipsSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.partnershipsList.0')}</li>
              <li>{t('about.partnershipsList.1')}</li>
              <li>{t('about.partnershipsList.2')}</li>
              <li>{t('about.partnershipsList.3')}</li>
            </ul>
          </section>
          {/* Get In Touch */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.getInTouchTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.getInTouchSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.getInTouchList.0')}</li>
              <li>{t('about.getInTouchList.1')}</li>
              <li>{t('about.getInTouchList.2')}</li>
              <li>{t('about.getInTouchList.3')}</li>
            </ul>
          </section>
          {/* Looking Forward */}
          <section className="w-full max-w-2xl mb-8">
            <h2 className="text-[#CE1126] text-xl font-bold mb-2" {...rtlListProps}>{t('about.lookingForwardTitle')}</h2>
            <h3 className="text-[#171725] text-lg font-bold mb-2" {...rtlListProps}>{t('about.lookingForwardSubtitle')}</h3>
            <ul className="list-none pl-0 text-[#434E58] text-base space-y-1" {...rtlListProps}>
              <li>{t('about.lookingForwardList.0')}</li>
              <li>{t('about.lookingForwardList.1')}</li>
              <li>{t('about.lookingForwardList.2')}</li>
              <li>{t('about.lookingForwardList.3')}</li>
            </ul>
          </section>
        </section>
      </div>
    </Layout>
  );
};

export default About;
