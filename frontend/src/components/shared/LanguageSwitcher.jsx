import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "@/redux/languageSlice";

const LanguageSwitcher = () => {
  const dispatch = useDispatch();
  const lang = useSelector((s) => s.language.lang);
  const change = (e) => dispatch(setLanguage(e.target.value));
  return (
    <select value={lang} onChange={change} className="border rounded-md px-2 py-1 text-sm">
      <option value="en">English</option>
      <option value="hi">हिंदी</option>
      <option value="te">తెలుగు</option>
    </select>
  );
};

export default LanguageSwitcher;
