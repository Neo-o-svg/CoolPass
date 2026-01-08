import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/reviws.json";

const common_words = { ...rawData }.common_words;
const formattedContent = { ...rawData }.reviews;
const buttons = { ...rawData }.buttons;

const reviewsSlice = createSlice({
  name: "reviews",
  initialState: {
    less_more_text: common_words,
    reviews: formattedContent,
    buttons: buttons,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default reviewsSlice.reducer;
