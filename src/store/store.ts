import { configureStore } from "@reduxjs/toolkit";

import headerMenuReducer from "./headerMenuSlice";
import heroReducer from "./heroSlice";
import languagesReducer from "./languagesSlice";
import headerTitlesReducer from "./headerTitlesSlice";
import attractionsReducer from "./attractionsSlice";
import experienceReducer from "./experienceSlice";
import all_inclusiveReducer from "./all_inclusiveSlice";
import howToReducer from "./howToSlice";
import newsReducer from "./newsSlice";
import buyCardReducer from "./buyCardSlice";
import reviewsReducer from "./reviewsSlice";
import footerReducer from "./footerSlice";
import underConstructionReducer from "./underConstructionSlice";

export const store = configureStore({
  reducer: {
    header_menu: headerMenuReducer,
    hero: heroReducer,
    languages: languagesReducer,
    headerTitles: headerTitlesReducer,
    attractions: attractionsReducer,
    experience: experienceReducer,
    all_inclusive: all_inclusiveReducer,
    howTo: howToReducer,
    news: newsReducer,
    buyCard: buyCardReducer,
    reviews: reviewsReducer,
    footer: footerReducer,
    under_construction: underConstructionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
