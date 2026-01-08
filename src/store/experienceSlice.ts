import { createSlice } from "@reduxjs/toolkit";
import rawData from "@/data/experience.json";

const formattedContent = Object.entries(rawData.content).reduce(
  (acc, [lang, langData]) => {
    acc[lang] = langData.benefits.items.map((item: any) => ({
      title: item.title,
      text: item.text,
    }));

    return acc;
  },
  {} as Record<string, { title: string; text: string }[]>
);

const experienceSlice = createSlice({
  name: "experience",
  initialState: {
    data: formattedContent,
    status: "succeeded" as const,
  },
  reducers: {},
});

export default experienceSlice.reducer;
