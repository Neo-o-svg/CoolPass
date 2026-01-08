import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import TitleLayout from "../layout/TitleLayout";

import BuySlider from "../sliders/BuySlider";


const BuySection = () => {
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const title =
    titles.header_texts.buy_pass[
      currentLang as keyof typeof titles.header_texts.buy_pass
    ];

  return (
    <section className="mt-10">
      <TitleLayout title={title} />
      <BuySlider />
    </section>
  );
};

export default BuySection;
