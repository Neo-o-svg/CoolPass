import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import rawData from "@/data/header_menu.json";

interface NavLink {
  translations: {
    [key: string]: string;
  };
}

interface BuyButton {
  translations: {
    [key: string]: string;
  };
}

interface HeaderData {
  nav_links: NavLink[];
  buy_button: BuyButton;
}

interface HeaderState {
  data: HeaderData | null;
  currentLang: string;
}

const initialState: HeaderState = {
  data: rawData as unknown as HeaderData,
  currentLang: "en",
};

const headerMenuSlice = createSlice({
  name: "header_menu",
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      state.currentLang = action.payload;
    },
    setHeaderData: (state, action: PayloadAction<HeaderData>) => {
      state.data = action.payload;
    },
  },
});

export const { setLanguage, setHeaderData } = headerMenuSlice.actions;
export default headerMenuSlice.reducer;
