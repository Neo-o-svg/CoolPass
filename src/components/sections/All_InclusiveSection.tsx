import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import TitleLayout from "../layout/TitleLayout";

type CardBgFormat = "jpeg" | "webp";
type DeviceType = "desktop" | "mobile";

interface CardBg {
  [device: string]: {
    [format in CardBgFormat]: string[];
  };
}

const cardBg: CardBg = {
  desktop: {
    jpeg: [
      "/images/optimized/all_incl_4-lg.jpeg",
      "/images/optimized/all_incl_3-lg.jpeg",
      "/images/optimized/all_incl_2-lg.jpeg",
      "/images/optimized/all_incl_1-lg.jpeg",
    ],
    webp: [
      "/images/optimized/all_incl_4-lg.webp",
      "/images/optimized/all_incl_3-lg.webp",
      "/images/optimized/all_incl_2-lg.webp",
      "/images/optimized/all_incl_1-lg.webp",
    ],
  },
  mobile: {
    jpeg: [
      "/images/optimized/all_incl_4-sm.jpeg",
      "/images/optimized/all_incl_3-sm.jpeg",
      "/images/optimized/all_incl_2-sm.jpeg",
      "/images/optimized/all_incl_1-sm.jpeg",
    ],
    webp: [
      "/images/optimized/all_incl_4-sm.webp",
      "/images/optimized/all_incl_3-sm.webp",
      "/images/optimized/all_incl_2-sm.webp",
      "/images/optimized/all_incl_1-sm.webp",
    ],
  },
};

interface CardLayoutProps {
  title: string;
  bgImg: string;
  features_list: string;
  button_text: string;
}

const CardLayout = ({
  title,
  bgImg,
  features_list,
  button_text,
}: CardLayoutProps) => {
  return (
    <div
      className="group relative w-140 h-75 rounded-[10px] overflow-hidden bg-cover bg-center cursor-pointer flex items-end justify-center p-5"
      style={{
        backgroundImage: `url("${bgImg}")`,
      }}
    >
      <div className="absolute inset-0 bg-[rgba(37,44,62,0.85)] flex flex-col justify-center items-start px-11.75 py-8 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 font-open-sans">
        <p className="text-white uppercase text-[18px] font-bold text-start ">
          {title}
        </p>
        <p className="text-white text-[14px] mt-3.75 leading-5.75 text-start">
          {features_list}
        </p>
        <a
          href="#"
          className="bg-[#DA4B07] hover:bg-[#ef5106] font-semibold  rounded-md text-white  h-10 mt-auto flex items-center justify-center px-5 text-[15px] leading-8.75 mx-auto"
        >
          {button_text}
        </a>
      </div>

      <div className="flex items-center justify-center bg-[rgba(218,75,7,0.7)] w-119 h-17.75 rounded-[10px]">
        <p className="text-white uppercase text-[18px] font-open-sans font-bold ">
          {title}
        </p>
      </div>
    </div>
  );
};

const All_InclusiveSection = () => {
  const { data } = useSelector((state: RootState) => state.all_inclusive);
  const currentLang = "en";

  const list = data[currentLang] ? Object.values(data[currentLang].items) : [];

  if (list.length === 0) return null;

  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: CardBgFormat = isWebpSupported ? "webp" : "jpeg";

  const displayTitle = "ALL-INCLUSIVE OFFER FOR YOUR PRAGUE SIGHTSEEING";

  return (
    <section className="mt-10">
      <TitleLayout title={displayTitle} />
      <div className="grid grid-cols-2 gap-5 mb-12.5">
        {list.map((item, index) => (
          <CardLayout
            key={index}
            title={item.title}
            features_list={item.features_list}
            button_text={item.button_text}
            bgImg={cardBg[device][format][index]}
          />
        ))}
      </div>
    </section>
  );
};

export default All_InclusiveSection;
