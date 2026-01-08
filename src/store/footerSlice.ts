import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/footer.json";

const formattedContent = { ...rawData };

const footerSlice = createSlice({
  name: "footer",
  initialState: {
    data: formattedContent,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default footerSlice.reducer;
