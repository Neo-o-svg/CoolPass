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
  const renderTextWithLink = (rawText: string) => {
    const target = "CoolPass CZ";
    if (!rawText.includes(target)) return rawText;

    const parts = rawText.split(target);
    return (
      <>
        {parts.map((part, index) => (
          <span key={index}>
            {part}
            {index < parts.length - 1 && (
              <Link
                to="https://www.coolpass.cz/"
                className="text-[rgba(37,44,62,0.6)] font-bold"
              >
                {target}
              </Link>
            )}
          </span>
        ))}
      </>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start md:items-stretch">
      <div
        className={`relative w-full overflow-hidden md:h-full md:rounded-[10px] shadow-sm group/img ${
          imageIsRight ? "md:order-1" : "md:order-0"
        } order-first`}
      >
        <div className="aspect-video md:aspect-auto md:h-full w-full overflow-hidden">
          <img
            src={src}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute bottom-0 right-0 bg-[rgba(37,44,62,0.6)] rounded-tl-[10px] w-22.5 h-7.75 flex items-center justify-center">
          <p className="text-white font-open-sans text-[11px] md:text-[13px] font-semibold tracking-wide">
            {imgDate}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start  font-open-sans pt-2">
        <p className="font-bold text-[17px] md:text-[18px] leading-tight md:leading-6 uppercase text-[#252c3e]">
          {title}
        </p>
        <div className="mt-3 md:mt-4 w-full h-11.5  md:max-w-140 md:h-44.75 overflow-hidden">
          <p className="text-[14px] leading-[1.6] text-[#252c3e]/90 whitespace-pre-line line-clamp-2 md:line-clamp-8">
            {renderTextWithLink(text)}
          </p>
        </div>

        <Link
          to="/under-construction"
          className="group/link flex items-center gap-2 mt-4 md:mt-6.25 text-[#da4b07] text-[12px] transition-all"
        >
          <span className="underline decoration-0.5 underline-offset-2 group-hover/link:text-[#ef5106]">
            {butonText}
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
      <div className="px-1 -mt-2.5">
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

        <div className="w-full md:max-w-57 md:ml-auto mt-3.75 md:mt-7.5">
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
