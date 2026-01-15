import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import FiveActiveStars from "../layout/FiveActiveStars";
import TitleLayout from "../layout/TitleLayout";
import AboutSlider from "../sliders/AboutSlider";

const SayAboutSection = () => {
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const title =
    titles.header_texts.customer_reviews[
      currentLang as keyof typeof titles.header_texts.customer_reviews
    ];

  return (
    <section>
      <div className="flex flex-col items-start justify-start md:items-center md:justify-between mb-10 md:flex-row md:mb-0">
        <TitleLayout title={title} />
        <div className="flex items-center mb-7.5 pl-2">
          <span className="font-open-sans font-bold text-[22px] leading-7.25 mr-3.5">
            4.6
          </span>
          <FiveActiveStars />
        </div>
      </div>

      <AboutSlider />
    </section>
  );
};

export default SayAboutSection;
