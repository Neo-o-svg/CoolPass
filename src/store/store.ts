import { configureStore } from "@reduxjs/toolkit";
import languagesReducer from "./languagesSlice";

export const store = configureStore({
  reducer: {
    languages: languagesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
