import { createI18n } from 'vue-i18n'

// 导入语言包
import zh from './zh.js'
import en from './en.js'
import ko from './ko.js'
import ja from './ja.js'

// 获取当前语言
const getCurrentLanguage = () => {
  const lang = localStorage.getItem('language-type')
  if (lang) {
    return lang
  }
  const navigatorLang = navigator.language || navigator.browserLanguage
  if (navigatorLang.indexOf('en') > -1) {
    return 'en'
  }
  return 'zh'
}

// 创建i18n实例
const i18n = createI18n({
  legacy: false, // 使用组合式API
  locale: getCurrentLanguage(),
  fallbackLocale: 'zh',
  messages: {
    zh,
    en,
    ko,
    ja
  }
})

export default i18n