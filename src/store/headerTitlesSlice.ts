import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/headerTitles.json";

const formattedContent = { ...rawData };

const headerTitlesSlice = createSlice({
  name: "headerTitles",
  initialState: {
    titles: formattedContent,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default headerTitlesSlice.reducer;
