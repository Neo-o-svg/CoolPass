import Footer from "./layout/Footer";
import Header from "./layout/Header";

import All_InclusiveSection from "./sections/All_InclusiveSection";
import BuySection from "./sections/BuySection";
import ExperienceSection from "./sections/ExperienceSection";
import HowToSection from "./sections/HowToSection";
import NewsSection from "./sections/NewsSection";
import SayAboutSection from "./sections/SayAboutSection";
import TopAttrSection from "./sections/TopAttrSection";
import HeroSlider from "./sliders/HeroSlider";

export default function Home() {
  return (
    <div className="min-h-screen  flex flex-col items-center">
      <Header />
      <HeroSlider />
      <div className="max-w-285 w-full px-4 md:pl-10 xl:pl-0 mx-auto">
        <TopAttrSection />
        <ExperienceSection />
        <All_InclusiveSection />
        <HowToSection />
        <NewsSection />
        <BuySection />
        <SayAboutSection />
      </div>
      <Footer />
    </div>
  );
}
