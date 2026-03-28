import { useSelector } from 'react-redux';
import { dictionaries, roleMap } from './translations';

export function useI18n(){
  const lang = useSelector(s => s.language.lang);
  const t = (key) => {
    const dict = dictionaries[lang] || dictionaries.en;
    return dict[key] ?? key;
  };
  const translateText = (text) => {
    if (!text || lang === 'en') return text;
    const map = roleMap[lang] || {};
    return map[text] || text;
  };
  return { t, lang, translateText };
}
