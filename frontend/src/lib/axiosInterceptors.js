import axios from "axios";
import store from "@/redux/store";
import { translateObject, getLang } from "@/i18n/i18n";

axios.interceptors.request.use((config) => {
  try {
    const lang = getLang();
    if (config.method === "post" || config.method === "put") {
      if (config.data && typeof config.data === "object") {
        config.data = translateObject(config.data, lang, "in");
      }
    }
  } catch {}
  return config;
});

axios.interceptors.response.use((response) => {
  try {
    const lang = getLang();
    if (response?.data && typeof response.data === "object") {
      if (response.data.jobs) {
        response.data.jobs = translateObject(response.data.jobs, lang, "out");
      }
      if (response.data.job) {
        response.data.job = translateObject(response.data.job, lang, "out");
      }
      if (response.data.user) {
        response.data.user = translateObject(response.data.user, lang, "out");
      }
    }
  } catch {}
  return response;
});
