import { configureStore } from "@reduxjs/toolkit";
import languagesReducer from "./languagesSlice";
import attractionsReducer from "./attractionsSlice";
import experienceReducer from "./experienceSlice";
import all_inclusiveReducer from "./all_inclusiveSlice";
import howToReducer from "./howToSlice";

export const store = configureStore({
  reducer: {
    languages: languagesReducer,
    attractions: attractionsReducer,
    experience: experienceReducer,
    all_inclusive: all_inclusiveReducer,
    howTo: howToReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
