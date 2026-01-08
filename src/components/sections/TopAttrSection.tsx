import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import TitleLayout from "../layout/TitleLayout";

import TopAttractionsSlider from "../sliders/TopAttractionsSlider";

const TopAttrSection = () => {
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const title =
    titles.header_texts.top_attractions[
      currentLang as keyof typeof titles.header_texts.top_attractions
    ];

  return (
    <section className="mt-10">
      <TitleLayout title={title} />
      <TopAttractionsSlider />
    </section>
  );
};

export default TopAttrSection;
