import { createI18n } from 'vue-i18n'
import en from './en.json'
import mk from './mk.json'

const i18n = createI18n({
  legacy: false,
  locale: 'mk', // default locale
  fallbackLocale: 'en',
  globalInjection: true,
  messages: {
    en,
    mk
  }
})
export default i18n;
