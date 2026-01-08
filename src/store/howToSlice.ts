import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/howTo.json";

const formattedContent = { ...rawData };

const howToSlice = createSlice({
  name: "howTo",
  initialState: {
    data: formattedContent,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default howToSlice.reducer;
