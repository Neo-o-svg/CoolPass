import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/buyCard.json";

const CardsData = rawData.sliderData.map((item, index) => ({
  id: index,
  translations: item.translations,
}));

const additionalInfo = rawData.additional_info.translations;

const buyCardSlice = createSlice({
  name: "buyCard",
  initialState: {
    cards: CardsData,
    additionalInfo: additionalInfo,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default buyCardSlice.reducer;
