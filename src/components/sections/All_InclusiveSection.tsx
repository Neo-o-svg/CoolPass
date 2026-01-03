import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";
import { useBreakpoints } from "@/hooks/useBreakpoints";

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
      "/images/optimized/all_incl_1-all_inclusive-lg.jpeg",
      "/images/optimized/all_incl_2-all_inclusive-lg.jpeg",
      "/images/optimized/all_incl_3-all_inclusive-lg.jpeg",
      "/images/optimized/all_incl_4-all_inclusive-lg.jpeg",
    ],
    webp: [
      "/images/optimized/all_incl_1-all_inclusive-lg.webp",
      "/images/optimized/all_incl_2-all_inclusive-lg.webp",
      "/images/optimized/all_incl_3-all_inclusive-lg.webp",
      "/images/optimized/all_incl_4-all_inclusive-lg.webp",
    ],
  },
  mobile: {
    jpeg: [
      "/images/optimized/all_incl_1-all_inclusive-sm.jpeg",
      "/images/optimized/all_incl_1-all_inclusive-sm.jpeg",
      "/images/optimized/all_incl_3-all_inclusive-sm.jpeg",
      "/images/optimized/all_incl_4-all_inclusive-sm.jpeg",
    ],
    webp: [
      "/images/optimized/all_incl_1-all_inclusive-sm.webp",
      "/images/optimized/all_incl_2-all_inclusive-sm.webp",
      "/images/optimized/all_incl_3-all_inclusive-sm.webp",
      "/images/optimized/all_incl_4-all_inclusive-sm.webp",
    ],
  },
};

interface CardLayoutProps {
  title: string;
  bgImg: string;
}

const CardLayout = ({ title, bgImg }: CardLayoutProps) => {
  return (
    <div
      className="w-140 h-75 rounded-[10px] overflow-hidden bg-cover bg-center cursor-pointer flex items-end justify-center p-5"
      style={{
        backgroundImage: `url("${bgImg}")`,
      }}
    >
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
  const list = data[currentLang] || [];

  if (list.length === 0) return null;

  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: CardBgFormat = isWebpSupported ? "webp" : "jpeg";

  return (
    <section className="mt-10">
      <h3 className="text-[#252c3e] uppercase text-[22px] leading-[130%] font-bold font-open-sans mb-7.5">
        ALL-INCLUSIVE OFFER FOR YOUR PRAGUE SIGHTSEEING
      </h3>
      <div className="grid grid-cols-2 gap-5 ">
        {list.map((item, index) => (
          <CardLayout
            key={index}
            title={item.title}
            bgImg={cardBg[device][format][index]}
          />
        ))}
      </div>
    </section>
  );
};

export default All_InclusiveSection;
