import { useRef } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout";
import styles from "./About.module.css";
import { Link } from "react-router-dom";

const HelpSupport: React.FC = () => {
  const { t } = useTranslation();
  const faqs = t('helpSupport.faqs', { returnObjects: true }) as { q: string; a: string }[];

  const messageRef = useRef<HTMLInputElement>(null);
  return (
    <Layout>
      <div className={styles.AboutPage + " bg-[#F7F7F7] pb-24"} style={{ paddingTop: '15rem', paddingBottom: '22.5rem' }}>
        {/* Breadcrumb */}
        <div className="w-full max-w-7xl flex items-center gap-2 text-sm mb-4 px-1">
          <Link to="/home" className="text-[#CE1126] font-medium hover:underline">{t('helpSupport.breadcrumbHome')}</Link>
          <img src="/arrow-right.png" alt=">" className="w-4 h-4" />
          <Link to="/help-support" className="text-[#78828A] font-medium hover:underline">{t('helpSupport.breadcrumbHelpSupport')}</Link>
        </div>
        <section className={styles.AboutTop}>
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <div style={{
              width: '181.23px',
              height: '36px',
              background: 'rgba(245, 207, 212, 0.2)',
              borderRadius: '26843500px',
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              flex: 'none',
              order: 0,
              flexGrow: 0,
              marginBottom: '1.3rem',
              marginTop: '-1rem',
              paddingLeft: '16px',
            }}>
              <img src="/ai.png" alt={t('helpSupport.aiBadge')} style={{
                width: 16,
                height: 16,
                borderRadius: 0,
                position: 'absolute',
                left: 16,
                top: 10,
              }} />
              <span style={{
                position: 'absolute',
                left: 40,
                top: 8,
                width: 127,
                height: 20,
                fontFamily: 'Arial',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: 14,
                lineHeight: '20px',
                textAlign: 'center',
                color: '#CE1126',
              }}>{t('helpSupport.aiBadge')}</span>
            </div>
          </div>
          <h1 style={{ color: '#ce1126', fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>{t('helpSupport.title')}</h1>
          <div style={{ color: '#ce1126', fontSize: '1.2rem', marginBottom: '-0.5rem' }}>{t('helpSupport.subtitle')}</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(245, 207, 212, 0.1)', border: '0.8px solid rgba(245, 207, 212, 0.2)', borderRadius: 10, padding: '12.8px 24.8px 12.8px 24.8px', minWidth: 128, display: 'flex', alignItems: 'center', gap: 8, color: '#CE1126', fontSize: 15 }}>
              <img src="/hs1.png" alt={t('helpSupport.feature1')} style={{ width: 20, height: 20, marginRight: 1 }} />
              {t('helpSupport.feature1')}
            </div>
            <div style={{ background: 'rgba(245, 207, 212, 0.1)', border: '0.8px solid rgba(245, 207, 212, 0.2)', borderRadius: 10, padding: '12.8px 24.8px 12.8px 24.8px', minWidth: 128, display: 'flex', alignItems: 'center', gap: 8, color: '#CE1126', fontSize: 15 }}>
              <img src="/hs2.png" alt={t('helpSupport.feature2')} style={{ width: 20, height: 20, marginRight: 1 }} />
              {t('helpSupport.feature2')}
            </div>
            <div style={{ background: 'rgba(245, 207, 212, 0.1)', border: '0.8px solid rgba(245, 207, 212, 0.2)', borderRadius: 10, padding: '12.8px 24.8px 12.8px 24.8px', minWidth: 128, display: 'flex', alignItems: 'center', gap: 8, color: '#CE1126', fontSize: 15 }}>
              <img src="/hs3.png" alt={t('helpSupport.feature3')} style={{ width: 20, height: 20, marginRight: 1 }} />
              {t('helpSupport.feature3')}
            </div>
          </div>
        </section>
        <div className={styles.AboutDivider} aria-hidden="true"></div>
        {/* Main Content */}
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-8 mt-1 w-full px-2 md:px-0">
          {/* Left: Get In Touch */}
          <div className="flex flex-col gap-4 w-full lg:w-[350px] min-w-0">
            <div>
              <div className="font-bold text-[#171725] text-lg mb-6">{t('helpSupport.getInTouch')}</div>
              <div className="flex flex-col gap-4">
                <div
                  style={{
                    width: '100%',
                    maxWidth: 350,
                    height: 88,
                    opacity: 1,
                    gap: '10px',
                    borderRadius: '8px',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: '#D1D8DD',
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    background: '#fff',
                  }}
                  className="w-full max-w-[350px]"
                >
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#CE1126]">
                    <img src="/call-s.png" alt={t('helpSupport.phoneSupport')} className="w-[24px] h-[24px]" />
                  </span>
                  <div>
                    <div className="font-medium text-[#171725] text-base">{t('helpSupport.phoneSupport')}</div>
                    <div className="text-[#66707A] text-sm">{t('helpSupport.phoneNumber')}</div>
                  </div>
                </div>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 350,
                    height: 88,
                    opacity: 1,
                    gap: '10px',
                    borderRadius: '8px',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: '#D1D8DD',
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    background: '#fff',
                  }}
                  className="w-full max-w-[350px]"
                >
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#CE1126]">
                    <img src="/sms-s.png" alt={t('helpSupport.emailSupport')} className="w-[24px] h-[24px]" />
                  </span>
                  <div>
                    <div className="font-medium text-[#171725] text-base">{t('helpSupport.emailSupport')}</div>
                    <div className="text-[#66707A] text-sm">{t('helpSupport.emailAddress')}</div>
                  </div>
                </div>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 350,
                    height: 151,
                    opacity: 1,
                    borderRadius: '14px',
                    borderWidth: '1.6px',
                    borderStyle: 'solid',
                    borderColor: '#F5CFD4',
                    background: 'rgba(245, 207, 212, 0.4)',
                    paddingTop: '25.6px',
                    paddingRight: '25.6px',
                    paddingBottom: '1.6px',
                    paddingLeft: '25.6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                  className="w-full max-w-[350px]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex items-center justify-center w-[48px] h-[48px] rounded-full bg-[#CE1126]">
                      <img src="/live-chat.png" alt={t('helpSupport.liveChat')} className="w-[24px] h-[24px]" />
                    </span>
                    <div>
                      <div className="font-bold text-[#0A0A0A] text-base">{t('helpSupport.liveChat')}</div>
                      <div className="text-[#364153] text-sm">{t('helpSupport.liveChatDesc')}</div>
                    </div>
                  </div>
                  <button
                    className="bg-[#CE1126] text-white font-regular mt-2 flex items-center justify-center gap-2"
                    style={{
                      width: '233px',
                      height: '40px',
                      borderRadius: '10px',
                      opacity: 1,
                      padding: 0,
                      marginLeft: 'auto',
                      marginTop: '-6px',
                    }}
                  >
                    <img src="/start-chat.png" alt={t('helpSupport.startChat')} className="w-4 h-4" />
                    {t('helpSupport.startChat')}
                  </button>
                </div>
              </div>
            </div>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 350,
                height: 256,
                borderRadius: '8px',
                overflow: 'hidden',
                opacity: 1,
                marginTop: '16px',
              }}
              className="w-full max-w-[350px]"
            >
              <img src="/ImageWithFallback.png" alt={t('helpSupport.expertSupportTeam')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                top: 0,
                width: '100%',
                background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%)',
                backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                minHeight: '80px',
              }}>
                <div className="text-white font-bold text-lg">{t('helpSupport.expertSupportTeam')}</div>
                <div className="text-white text-sm">{t('helpSupport.expertSupportDesc')}</div>
              </div>
            </div>
          </div>
          {/* Right: Chat UI */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            <div
              style={{
                background: '#fff',
                border: '1px solid #D1D8DD',
                borderRadius: '16px',
                boxSizing: 'border-box',
                padding: '24px',
                minHeight: '700px',
                width: '100%',
                maxWidth: 866,
                display: 'flex',
                flexDirection: 'column',
                gap: '0',
                position: 'relative',
              }}
              className="w-full max-w-[860px]"
            >
              {/* Header */}
              <div style={{ background: '#FAFAFA', borderRadius: 0, padding: '18px 24px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src="/bot.png" alt={t('helpSupport.supportAssistant')} style={{ width: 40, height: 40 }} />
                <div>
                  <div style={{ fontWeight: 700, color: '#CE1126', fontSize: 18, lineHeight: '24px' }}>{t('helpSupport.supportAssistant')}</div>
                  <div style={{ fontWeight: 400, color: '#CE1126', fontSize: 12, lineHeight: '20px' }}>{t('helpSupport.onlineNow')}</div>
                </div>
              </div>
              {/* Quick questions bar */}
              <div style={{ background: '#F7F8FA', borderRadius: 0, padding: '18px 24px', marginBottom: 16, border: '1px solid #ECF1F6' }}>
                <div style={{ color: '#78828A', fontSize: 13, fontWeight: 500, marginBottom: 12 }}>{t('helpSupport.quickQuestions')}</div>
                <div 
                  style={{ display: 'flex', gap: 12 }}
                  className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3 w-full overflow-x-auto"
                >
                  <button 
                    style={{ background: '#fff', border: '1px solid #ECF1F6', borderRadius: 20, padding: '8px 18px', color: '#171725', fontSize: 13 }}
                    className="whitespace-nowrap px-3 py-2 rounded-full border border-[#ECF1F6] bg-white text-xs sm:text-sm min-w-[120px]"
                  >{t('helpSupport.quickTrackOrder')}</button>
                  <button 
                    style={{ background: '#fff', border: '1px solid #ECF1F6', borderRadius: 20, padding: '8px 18px', color: '#171725', fontSize: 13 }}
                    className="whitespace-nowrap px-3 py-2 rounded-full border border-[#ECF1F6] bg-white text-xs sm:text-sm min-w-[120px]"
                  >{t('helpSupport.quickPaymentMethods')}</button>
                  <button 
                    style={{ background: '#fff', border: '1px solid #ECF1F6', borderRadius: 20, padding: '8px 18px', color: '#171725', fontSize: 13 }}
                    className="whitespace-nowrap px-3 py-2 rounded-full border border-[#ECF1F6] bg-white text-xs sm:text-sm min-w-[120px]"
                  >{t('helpSupport.quickShippingInfo')}</button>
                  <button 
                    style={{ background: '#fff', border: '1px solid #ECF1F6', borderRadius: 20, padding: '8px 18px', color: '#171725', fontSize: 13 }}
                    className="whitespace-nowrap px-3 py-2 rounded-full border border-[#ECF1F6] bg-white text-xs sm:text-sm min-w-[120px]"
                  >{t('helpSupport.quickReturnPolicy')}</button>
                </div>
              </div>
              {/* Chat area */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 0 0', display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* Bot message */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <img src="/bot.png" alt="Bot" style={{ width: 40, height: 40, marginTop: 4 }} />
                  <div style={{ background: '#CE1126', color: '#fff', borderRadius: 16, borderTopLeftRadius: 0, padding: '18px 80px 12px 20px', fontSize: 14, maxWidth: 520, minWidth: 220, fontWeight: 400, lineHeight: '22px', position: 'relative', marginTop: 12 }}>
                    {t('helpSupport.botWelcome')}
                    <br /><br />{t('helpSupport.botWelcome2')}
                    <div style={{ fontSize: 13, color: '#fff', opacity: 0.8, marginTop: 8 }}>{t('helpSupport.botWelcomeTime')}</div>
                  </div>
                </div>
                {/* User message */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', gap: 12 }}>
                  <div style={{ background: '#F7F8FA', color: '#171725', borderRadius: 16, borderTopRightRadius: 0, padding: '18px 20px 12px 20px', fontSize: 14, maxWidth: 420, minWidth: 220, fontWeight: 400, lineHeight: '22px', textAlign: 'left', position: 'relative' }}>
                    {t('helpSupport.userSampleMessage')}
                    <div style={{ fontSize: 13, color: '#66707A', opacity: 0.8, marginTop: 8, textAlign: 'right' }}>{t('helpSupport.userSampleTime')}</div>
                  </div>
                </div>
              </div>
              {/* Message input */}
              <form style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 24 }} onSubmit={e => { e.preventDefault(); messageRef.current?.value && (messageRef.current.value = ""); }}>
                <input ref={messageRef} type="text" placeholder={t('helpSupport.inputPlaceholder')} style={{ flex: 1, border: '1px solid #D1D8DD', borderRadius: 8, padding: '12px 16px', fontSize: 16, outline: 'none' }} />
                <button type="submit" style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                  <img src="/sendM.png" alt={t('helpSupport.send')} style={{ width: 40, height: 40 }} />
                </button>
              </form>
            </div>
          </div>
        </div>
        {/* FAQ Section */}
        <div style={{
          maxWidth: 896,
          margin: '64px auto 0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          background: 'transparent',
        }}
        className="w-full max-w-full md:max-w-[896px] px-2"
        >
          {/* Badge */}
          <div style={{
            width: 181.75,
            height: 36,
            background: 'rgba(245, 207, 212, 0.2)',
            borderRadius: 26843500,
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            marginBottom: -8,
            marginTop: -24,
          }}>
            <img src="/Common Questions.png" alt={t('helpSupport.commonQuestionsBadge')} style={{ width: 16, height: 16, position: 'absolute', left: 16, top: 10 }} />
            <span style={{
              position: 'absolute',
              left: 16,
              top: 8,
              width: 175,
              height: 20,
              fontStyle: 'normal',
              fontWeight: 400,
              fontSize: 14,
              lineHeight: '20px',
              textAlign: 'center',
              color: '#CE1126',
            }}>{t('helpSupport.commonQuestionsBadge')}</span>
          </div>
          {/* Title & Description */}
          <div style={{ width: '100%', maxWidth: 487, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 8 }} className="w-full max-w-full md:max-w-[487px] mx-auto">
            <h2 style={{ color: '#171725', fontFamily: 'Inter', fontWeight: 700, fontSize: 24, lineHeight: '29px', textAlign: 'center', margin: 0 }}>{t('helpSupport.faqTitle')}</h2>
            <div style={{ color: '#434E58', fontFamily: 'Arial', fontWeight: 400, fontSize: 16, lineHeight: '24px', textAlign: 'center' }}>
              {t('helpSupport.faqDesc')}
            </div>
          </div>
          {/* Search Bar */}
          <form
            className="flex items-center h-12 border border-gray-300 md:border-[#CE1126] rounded-lg bg-white px-2 min-w-0 w-full md:w-[600px] lg:w-[896px] max-w-full mt-0 md:mt-0"
            style={{ marginLeft: '0px', marginRight: '0px', maxWidth: '100%', minWidth: '120px', marginBottom: -4 }}
            onSubmit={e => e.preventDefault()}
          >
            <div className="flex items-center justify-center bg-white rounded-lg border-0 md:border md:border-[#ECECEC] h-[32px] w-[32px]" style={{ marginLeft: '8px' }}>
              <img src="/SearchW.png" alt={t('helpSupport.faqSearch')} className="w-[24px] h-[24px]" />
            </div>
            <input
              type="text"
              className="flex-1 mx-2 text-xs md:text-base font-medium text-[#9CA3AF] bg-transparent border-none outline-none placeholder-[#9CA3AF] h-full min-w-0"
              placeholder={t('helpSupport.faqSearchPlaceholder')}
              style={{ fontFamily: 'Inter, sans-serif', minWidth: '80px', maxWidth: '100%' }}
            />
            <button
              type="submit"
              className="hidden md:flex bg-white border border-[#ECECEC] rounded-lg text-xs md:text-base font-medium text-[#171725] items-center justify-center px-2 md:px-4 h-8 transition hover:bg-[#F5F5F5]"
              style={{ fontFamily: 'Inter, sans-serif', marginRight: '8px' }}
            >
              {t('helpSupport.faqSearch')}
            </button>
          </form>
          {/* FAQ List */}
          <div style={{ width: '100%', maxWidth: 896, display: 'flex', flexDirection: 'column', gap: 16 }} className="w-full max-w-full md:max-w-[896px] flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <details key={i} style={{
                background: '#FDFDFD',
                border: '1.6px solid #D1D8DD',
                borderRadius: 14,
                padding: '1.6px 25.6px',
                marginBottom: 0,
                minHeight: 63,
                boxSizing: 'border-box',
              }}>
                <summary style={{
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontFamily: 'Inter',
                  fontSize: 14,
                  color: '#171725',
                  padding: '18.8px 0 0 0',
                  outline: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}> 
                  {faq.q}
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 6L8 10L12 6" stroke="#717182" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </summary>
                <div style={{ color: '#364153', fontFamily: 'Inter', fontWeight: 400, fontSize: 14, lineHeight: '17px', margin: '8px 0 18px 0' }}>{faq.a}</div>
              </details>
            ))}
          </div>
          {/* Pagination */}
          <div 
            style={{ width: '100%', maxWidth: 556, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6, margin: '8px auto 0 auto', justifyContent: 'center' }}
            className="w-full max-w-full sm:max-w-[556px] flex flex-wrap sm:flex-nowrap items-center gap-1 sm:gap-1 justify-center overflow-x-auto px-1"
          >
            {/* First */}
            <button 
              style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 4, width: 74, height: 36, cursor: 'pointer' }}
              className="min-w-[56px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3"
            >
              <img src="/ll.png" alt="«" style={{ width: 8, height: 8, marginRight: 4 }} />
              <span style={{ fontSize: 14, color: '#313131', fontFamily: 'Inter' }}>{t('helpSupport.paginationFirst')}</span>
            </button>
            {/* Back */}
            <button 
              style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 4, width: 77, height: 36, cursor: 'pointer' }}
              className="min-w-[56px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3"
            >
              <img src="/l.png" alt="<" style={{ width: 6, height: 8, marginRight: 6 }} />
              <span style={{ fontSize: 14, color: '#313131', fontFamily: 'Inter' }}>{t('helpSupport.paginationBack')}</span>
            </button>
            {/* Pages */}
            <button className="min-w-[32px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3" style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', width: 31, height: 36, fontSize: 14, color: '#313131', fontFamily: 'Inter', cursor: 'pointer' }}>1</button>
            <button className="min-w-[32px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3" style={{ background: '#ce1126', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', width: 33, height: 36, fontSize: 14, color: '#fff', fontFamily: 'Inter', cursor: 'pointer' }}>2</button>
            <button className="min-w-[32px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3" style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', width: 33, height: 36, fontSize: 14, color: '#313131', fontFamily: 'Inter', cursor: 'pointer' }}>3</button>
            <button className="min-w-[32px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3" style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', width: 33, height: 36, fontSize: 14, color: '#313131', fontFamily: 'Inter', cursor: 'pointer' }}>4</button>
            <span className="px-2 text-xs sm:text-sm" style={{ padding: '0 8px', color: '#313131', fontFamily: 'Inter', fontSize: 14 }}>...</span>
            <button className="min-w-[32px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3" style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', width: 41, height: 36, fontSize: 14, color: '#313131', fontFamily: 'Inter', cursor: 'pointer' }}>25</button>
            {/* Next */}
            <button 
              style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 4, width: 76, height: 36, cursor: 'pointer' }}
              className="min-w-[56px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3"
            >
              <span style={{ fontSize: 14, color: '#313131', fontFamily: 'Inter', marginRight: 6 }}>{t('helpSupport.paginationNext')}</span>
              <img src="/r.png" alt=">" style={{ width: 4, height: 8 }} />
            </button>
            {/* Last */}
            <button 
              style={{ background: '#fff', border: '1px solid #E9E9E9', borderRadius: 4, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 4, width: 73, height: 36, cursor: 'pointer' }}
              className="min-w-[56px] h-8 sm:h-9 text-xs sm:text-sm px-2 sm:px-3"
            >
              <span style={{ fontSize: 14, color: '#313131', fontFamily: 'Inter', marginRight: 6 }}>{t('helpSupport.paginationLast')}</span>
              <img src="/rr.png" alt=">>" style={{ width: 8, height: 8 }} />
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HelpSupport;
