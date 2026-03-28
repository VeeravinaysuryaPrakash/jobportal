import { createSlice } from "@reduxjs/toolkit";

const initialLang = typeof window !== "undefined" && localStorage.getItem("lang") || "en";

const languageSlice = createSlice({
  name: "language",
  initialState: { lang: initialLang },
  reducers: {
    setLanguage: (state, action) => {
      state.lang = action.payload;
      if (typeof window !== "undefined") localStorage.setItem("lang", action.payload);
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
