"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";

import TitleLayout from "../layout/TitleLayout";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import { Link } from "react-router-dom";

type ImgFormat = "jpeg" | "webp";
type DeviceType = "desktop" | "mobile";

interface ImgObj {
  [device: string]: {
    [format in ImgFormat]: string[];
  };
}

const images: ImgObj = {
  desktop: {
    jpeg: [
      "/images/optimized/news_2-lg.jpeg",
      "/images/optimized/news_1-lg.jpeg",
    ],
    webp: [
      "/images/optimized/news_2-lg.webp",
      "/images/optimized/news_1-lg.webp",
    ],
  },
  mobile: {
    jpeg: [
      "/images/optimized/news_2-sm.jpeg",
      "/images/optimized/news_1-sm.jpeg",
    ],
    webp: [
      "/images/optimized/news_2-sm.webp",
      "/images/optimized/news_1-sm.webp",
    ],
  },
};

interface NewsCardProps {
  src: string;
  imageIsRight: boolean;
  title: string;
  text: string;
  butonText: string;
  imgDate: string;
}

const NewsCard = ({
  src,
  imageIsRight,
  title,
  text,
  butonText,
  imgDate,
}: NewsCardProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
      <div
        className={`relative max-w-140  w-full sm:mx-auto overflow-hidden rounded-[10px] shadow-sm group/img ${
          imageIsRight ? "md:order-1" : "md:order-0"
        } order-first`}
      >
        <div className="aspect-video w-full overflow-hidden ">
          <img
            src={src}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
          />
        </div>

        <div className="absolute bottom-0 right-0 bg-[#252c3e]/50 backdrop-blur-sm px-4 py-1.5 rounded-tl-[10px]">
          <p className="text-white font-open-sans text-[11px] md:text-[13px] font-bold tracking-wide">
            {imgDate}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start justify-center font-open-sans">
        <p className="font-bold text-[17px] md:text-[20px] leading-tight md:leading-6 uppercase text-[#252c3e]">
          {title}
        </p>

        <p className="mt-3 md:mt-4 text-[14px] leading-relaxed text-[#252c3e]/90 whitespace-pre-line line-clamp-4 md:line-clamp-none">
          {text}
        </p>

        <Link
          to="/under-construction"
          className="group/link flex items-center gap-2 mt-4 md:mt-6
          text-[#da4b07] font-bold text-[13px] uppercase tracking-wider
          transition-all"
        >
          <span className="underline decoration-2 underline-offset-4 group-hover/link:text-[#ef5106]">
            {butonText}
          </span>
          <span className="transition-transform group-hover/link:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </div>
  );
};

const NewsSection = () => {
  const { cards, buttons } = useSelector((state: RootState) => state.news);
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const title =
    titles.header_texts.latest_news[
      currentLang as keyof typeof titles.header_texts.latest_news
    ];

  if (!cards || cards.length === 0) return null;

  const localizedCards = cards.map((card: any) => ({
    id: card.id,
    ...card[currentLang],
  }));

  const seeAllText =
    buttons.see_all_news[currentLang as keyof typeof buttons.see_all_news];
  const seeMoreText =
    buttons.see_more[currentLang as keyof typeof buttons.see_more];

  const { isWebpSupported } = useWebpSupport();
  const { isMobile } = useBreakpoints();

  const isMobileLayout = isMobile;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: ImgFormat = isWebpSupported ? "webp" : "jpeg";

  const cardImages = images[device][format];

  return (
    <section className="">
      <TitleLayout title={title} />
      <div className="px-1">
        <div className="flex flex-col gap-10 md:gap-16.25">
          {localizedCards.map((card: any, index: number) => (
            <NewsCard
              key={card.id || index}
              src={cardImages[index % cardImages.length]}
              imageIsRight={index % 2 !== 0}
              title={card.title}
              text={card.text}
              butonText={seeMoreText}
              imgDate={card.imgDate}
            />
          ))}
        </div>

        <div className="w-full md:max-w-57 md:ml-auto mt-10 md:mt-7.5">
          <Link
            to="/under-construction"
            className="flex items-center justify-center h-12 rounded-[5px]
            bg-[#DA4B07] hover:bg-[#ef5106] transition-colors font-bold
            text-white font-open-sans text-[15px] uppercase w-full"
          >
            {seeAllText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
