import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";

import TitleLayout from "../layout/TitleLayout";
import { useBreakpoints } from "@/hooks/useBreakpoints";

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
    <div className="grid grid-cols-2 gap-5">
      <div className={`relative ${imageIsRight ? "order-1" : "order-0"}`}>
        <img
          src={src}
          alt="News card img"
          loading="lazy"
          className="rounded-[10px]"
        />
        <div className="absolute bottom-0 right-0 rounded-br-[10px] bg-[rgba(37,44,62,0.6)] w-22.5 h-6.75 flex items-center p-1">
          <p className="text-white font-open-sans text-[14px] font-semibold">
            {imgDate}
          </p>
        </div>
      </div>

      <a href="#">
        <div className="flex flex-col items-start justify-start font-open-sans">
          <p className="font-bold text-[18px] leading-5.75 uppercase text-[#252c3e]">
            {title}
          </p>

          <p className="mt-3.75 text-[14px] leading-5.75 text-[#252c3e] whitespace-pre-line">
            {text}
          </p>

          <a
            href="#"
            className="underline mt-6.25 capitalize text-[12px] text-[#da4b07]"
          >
            {butonText}
          </a>
        </div>
      </a>
    </div>
  );
};

const NewsSection = () => {
  const { cards, buttons } = useSelector((state: RootState) => state.news);

  const currentLang = "en";

  if (!cards || cards.length === 0) {
    return null;
  }

  const localizedCards = cards.map((card: any) => ({
    id: card.id,
    ...card[currentLang],
  }));

  const seeAllText = buttons.see_all_news[currentLang];
  const seeMoreText = buttons.see_more[currentLang];

  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: ImgFormat = isWebpSupported ? "webp" : "jpeg";

  const cardImages = images[device][format];

  const displayTitle = "LATEST NEWS";

  return (
    <section>
      <TitleLayout title={displayTitle} />
      <div className="flex flex-col gap-16.25">
        {localizedCards.map((card: any, index) => (
          <NewsCard
            src={cardImages[index]}
            imageIsRight={index % 2 !== 0}
            title={card.title}
            text={card.text}
            butonText={seeMoreText}
            imgDate={card.imgDate}
          />
        ))}
      </div>
      <div className="max-w-57 px-5 h-12 rounded-[5px] bg-[#DA4B07] hover:bg-[#ef5106] flex items-center justify-center ml-auto mt-7.5">
        <a
          href="#"
          className="font-bold text-white font-open-sans leading-4.75 text-[15px] uppercase"
        >
          {seeAllText}
        </a>
      </div>
    </section>
  );
};

export default NewsSection;
