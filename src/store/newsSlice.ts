import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/news.json";


const CardsData = rawData.news.map((item) => ({
  id: item._id,
  ...item.content,
}));


const uiData = rawData.ui_translations.buttons;

const newsSlice = createSlice({
  name: "news",
  initialState: {
    cards: CardsData,
    buttons: uiData, 
    status: "succeeded" as const,
  },
  reducers: {},
});

export default newsSlice.reducer;
