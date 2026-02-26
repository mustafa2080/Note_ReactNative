import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store';
import { I18nManager } from 'react-native';
import i18n from '../localization';

export const useLocale = () => {
  const { t } = useTranslation();
  const { settings, updateSettings } = useAppStore();

  const changeLanguage = async (lang: 'en' | 'ar') => {
    await i18n.changeLanguage(lang);
    const isRTL = lang === 'ar';
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);
    updateSettings({ language: lang });
  };

  return {
    t,
    language: settings.language,
    isRTL: settings.language === 'ar',
    changeLanguage,
  };
};
