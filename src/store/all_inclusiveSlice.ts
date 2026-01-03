import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/all_inclusive.json";

const formattedContent = { ...rawData };

const all_inclusiveSlice = createSlice({
  name: "all_inclusive",
  initialState: {
    data: formattedContent,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default all_inclusiveSlice.reducer;
