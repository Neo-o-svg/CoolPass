import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/underConstraction.json";

const formattedContent = { ...rawData };

const under_constructionSlice = createSlice({
  name: "under_construction",
  initialState: {
    data: formattedContent,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default under_constructionSlice.reducer;
