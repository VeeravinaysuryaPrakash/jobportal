import store from "@/redux/store";
import { dictionaries, roleMap } from "./translations";

export function getLang() {
  const state = store.getState();
  return state?.language?.lang || "en";
}

export function t(key) {
  const lang = getLang();
  const dict = dictionaries[lang] || dictionaries.en;
  return dict[key] || key;
}

export function translateText(text, toLang) {
  if (!text || toLang === "en") return text;
  const map = roleMap[toLang] || {};
  return map[text] || text;
}

export function translateObject(obj, toLang, direction) {
  if (!obj || toLang === "en") return obj;
  const convert = (val) => {
    if (typeof val === "string") {
      if (direction === "out") return translateText(val, toLang);
      if (direction === "in") return translateText(val, "en");
      return val;
    }
    return val;
  };
  const out = Array.isArray(obj) ? obj.map((v) => convert(v)) : { ...obj };
  if (!Array.isArray(out)) {
    Object.keys(out).forEach((k) => {
      if (out[k] && typeof out[k] === "object") out[k] = translateObject(out[k], toLang, direction);
      else out[k] = convert(out[k]);
    });
  }
  return out;
}
