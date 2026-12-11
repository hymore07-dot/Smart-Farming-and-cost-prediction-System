import React, { createContext, useContext, useState } from 'react';

const TRANSLATIONS = {
  en: {
    navHome: 'Home',
    navPredict: 'Cost & Profit Prediction',
    navDisease: 'AI Disease Detection',
    navInfo: 'Weather & Mandi',
    logout: 'Logout',
    signIn: 'Sign In',
    tagline: 'Smart Farming Intelligence',
  },
  hi: {
    navHome: 'होम',
    navPredict: 'लागत और मुनाफा अनुमान',
    navDisease: 'AI रोग पहचान',
    navInfo: 'मौसम और मंडी भाव',
    logout: 'लॉगआउट',
    signIn: 'लॉगिन',
    tagline: 'स्मार्ट कृषि बुद्धिमत्ता',
  },
  mr: {
    navHome: 'मुख्यपृष्ठ',
    navPredict: 'खर्च व नफा अंदाज',
    navDisease: 'AI पीक रोग तपासणी',
    navInfo: 'हवामान व बाजारभाव',
    logout: 'बाहेर पडा',
    signIn: 'लॉगिन',
    tagline: 'स्मार्ट शेती सल्लागार',
  },
};

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => TRANSLATIONS.en[k] || k,
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem('shetisarthi_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (nextLang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem('shetisarthi_lang', nextLang);
    } catch {}
  };

  const t = (key) => (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
