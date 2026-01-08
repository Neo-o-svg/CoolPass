import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/attractions.json";

const formattedItems = Object.entries(rawData.content).map(([id, content]) => ({
  id,
  ...(content as object),
}));

const includedText = rawData.included_text;

const attractionsSlice = createSlice({
  name: "attractions",
  initialState: {
    items: formattedItems,
    includedText: includedText,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default attractionsSlice.reducer;
