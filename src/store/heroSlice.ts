import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/hero.json";

interface TranslatableField {
  translations: {
    [key: string]: string;
  };
}

export interface HeroData {
  brand_name: TranslatableField;
  tagline: TranslatableField;
  description: TranslatableField;
  search_placeholder: TranslatableField;
  cta_button: TranslatableField;
  features: TranslatableField;
  photo_text: TranslatableField;
  nothing_found: TranslatableField;
}

interface HeroState {
  data: HeroData;
}

const initialState: HeroState = {
  data: rawData as HeroData,
};

const heroSlice = createSlice({
  name: "hero",
  initialState,
  reducers: {},
});

export default heroSlice.reducer;
