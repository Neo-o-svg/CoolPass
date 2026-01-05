import Header from "./Header";

import HeroSlider from "../sliders/HeroSlider";
import TopAttrSection from "../sections/TopAttrSection";
import ExperienceSection from "../sections/ExperienceSection";
import All_InclusiveSection from "../sections/All_InclusiveSection";
import HowToSection from "../sections/HowToSection";
import NewsSection from "../sections/NewsSection";

export default function Home() {
  return (
    <div className="min-h-screen  flex flex-col items-center">
      <Header />
      <HeroSlider />
      <div className="max-w-285">
        <TopAttrSection />
        <ExperienceSection />
        <All_InclusiveSection/>                                                                                   
        <HowToSection />
        <NewsSection/>
      </div>
    </div>
  );
}
