"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { useWebpSupport } from "@/hooks/web/useWebpSupport";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import TitleLayout from "../layout/TitleLayout";
import { Link } from "react-router-dom";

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
      className="group relative w-full h-60 md:h-75 rounded-[10px] overflow-hidden bg-cover bg-center cursor-pointer flex items-end justify-center p-4 md:p-5"
      style={{
        backgroundImage: `url("${bgImg}")`,
      }}
    >
      <div className="absolute inset-0 bg-[rgba(37,44,62,0.85)] flex flex-col justify-center items-start px-6 md:px-11.75 py-6 md:py-8 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 font-open-sans">
        <p className="text-white uppercase text-[16px] md:text-[18px] font-bold text-start leading-tight">
          {title}
        </p>
        <p className="text-white text-[12px] md:text-[14px] mt-2 md:mt-3.75 leading-snug md:leading-5.75 text-start">
          {features_list}
        </p>
        <div className="bg-[#DA4B07] hover:bg-[#ef5106] font-semibold rounded-md text-white h-9 md:h-10 mt-auto flex items-center justify-center px-4 md:px-5 text-[13px] md:text-[15px] mx-auto transition-colors">
          {button_text}
        </div>
      </div>

      <div className="flex items-center justify-center bg-[rgba(218,75,7,0.7)] w-[90%] min-h-12.5 md:h-17.75 rounded-[10px] px-3 mb-1">
        <p className="text-white uppercase text-[14px] md:text-[18px] font-open-sans font-bold text-center leading-tight">
          {title}
        </p>
      </div>
    </div>
  );
};

const All_InclusiveSection = () => {
  const { data } = useSelector((state: RootState) => state.all_inclusive);
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);

  const title =
    titles.header_texts.all_inclusive[
      currentLang as keyof typeof titles.header_texts.all_inclusive
    ];

  const list = data[currentLang as keyof typeof data]
    ? Object.values(data[currentLang as keyof typeof data].items)
    : [];

  const { isWebpSupported } = useWebpSupport();
  const { isMobile } = useBreakpoints();

  const isMobileLayout = isMobile;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: CardBgFormat = isWebpSupported ? "webp" : "jpeg";

  if (list.length === 0) return null;

  return (
    <section className="mt-12.5">
      <TitleLayout title={title}/>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-12.5 px-1">
        {list.map((item, index) => (
          <Link
            key={`${item.title}-${index}`}
            to="/under-construction"
            className="block w-full"
          >
            <CardLayout
              title={item.title}
              features_list={item.features_list}
              button_text={item.button_text}
              bgImg={
                cardBg[device][format][index % cardBg[device][format].length]
              }
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default All_InclusiveSection;
