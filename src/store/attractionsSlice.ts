import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/attractions.json";

// Превращаем объект { "id1": {...}, "id2": {...} } в массив [ { id: "id1", ru: ... }, ... ]
const formattedItems = Object.entries(rawData).map(([id, content]) => ({
  id,
  ...(content as object),
}));

const attractionsSlice = createSlice({
  name: "attractions",
  initialState: {
    items: formattedItems,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default attractionsSlice.reducer;
