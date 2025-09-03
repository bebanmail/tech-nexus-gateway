import { useState, useEffect } from 'react';
import translations from '@/data/translations.json';

type Language = 'en' | 'vi' | 'zh' | 'ko';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && ['en', 'vi', 'zh', 'ko'].includes(savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('language', language);
    
    // Reload the page immediately to ensure all content is updated with the new language
    // This prevents any cached or stale content from showing in the old language
    window.location.reload();
  };

  const changeLanguageWithoutReload = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('language', language);
  };

  const t = (key: string) => {
    const keys = key.split('.');
    let value: any = translations[currentLanguage];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return value || key;
  };

  return {
    currentLanguage,
    changeLanguage,
    changeLanguageWithoutReload,
    t,
    translations: translations[currentLanguage]
  };
};
