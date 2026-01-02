import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export type Language = {
  _id: string;
  title: string;
  alpha2code: string;
  isActive: boolean;
};

export const fetchLanguages = createAsyncThunk(
  "languages/fetchLanguages",
  async () => {
    const res = await fetch("https://api2.praguecoolpass.com/languages/active");
    const data: Language[] = await res.json();
    return data;
  }
);

interface LanguagesState {
  items: Language[];
  status: "idle" | "loading" | "failed";
}

const initialState: LanguagesState = {
  items: [],
  status: "idle",
};

const languagesSlice = createSlice({
  name: "languages",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLanguages.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchLanguages.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(fetchLanguages.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default languagesSlice.reducer;
