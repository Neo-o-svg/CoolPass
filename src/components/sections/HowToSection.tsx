"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import TitleLayout from "../layout/TitleLayout";

type CardBgFormat = "jpeg" | "webp";
type DeviceType = "desktop" | "mobile";

interface CardImg {
  [device: string]: {
    [format in CardBgFormat]: string[];
  };
}

const SHARED_DECORATIVE = [
  "/images/decorative/dark_app_store.svg",
  "/images/decorative/dark_google_play.svg",
  "/images/decorative/digital_pass.png",
  "/images/decorative/hand_with_phone.png",
];

const cardImgs: CardImg = {
  desktop: {
    jpeg: ["/images/optimized/how_to_1-lg.jpeg"],
    webp: ["/images/optimized/how_to_1-lg.webp"],
  },
  mobile: {
    jpeg: ["/images/optimized/how_to_1-sm.jpeg"],
    webp: ["/images/optimized/how_to_1-sm.webp"],
  },
};

const getCardImgs = (device: DeviceType, format: CardBgFormat): string[] => {
  return [...SHARED_DECORATIVE, ...cardImgs[device][format]];
};

interface HowToCardProps {
  image1: string;
  image2?: string;
  link1?: string;
  link2?: string;
  stepNumber: number;
  description: string;
}

const HowToCard = ({
  image1,
  image2,
  link1,
  link2,
  stepNumber,
  description,
}: HowToCardProps) => {
  const renderImage = (
    src: string,
    alt: string,
    link?: string,
    extraClass = ""
  ) => {
    const content = (
      <img
        src={src}
        alt={alt}
        className={`max-h-full w-auto object-contain ${extraClass}`}
      />
    );

    return link ? (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="max-h-full flex items-center shrink-0"
      >
        {content}
      </a>
    ) : (
      content
    );
  };

  return (
    <div className="w-full lg:w-67.5 min-h-87.5 lg:h-103.75 flex flex-col items-center">
      <div className="flex items-center justify-center flex-col h-40 lg:h-48 mb-4">
        {renderImage(image1, `Step ${stepNumber} primary`, link1)}

        {image2 &&
          renderImage(image2, `Step ${stepNumber} secondary`, link2, "mt-3.75")}
      </div>

      <p className="text-center font-bold font-open-sans text-[20px] lg:text-[22px] leading-7.25 text-[#252c3e] mt-1.75">
        {stepNumber}
      </p>

      <p className="mt-1.75 font-open-sans text-[14px] text-[#252c3e] leading-relaxed lg:leading-5.75 text-center px-2">
        {description}
      </p>
    </div>
  );
};

const HowToSection = () => {
  const { data } = useSelector((state: RootState) => state.howTo);
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const title =
    titles.header_texts.how_to_use[
      currentLang as keyof typeof titles.header_texts.how_to_use
    ];

  const list = data[currentLang as keyof typeof data]
    ? Object.values(data[currentLang as keyof typeof data])
    : [];

  if (list.length === 0) return null;

  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: CardBgFormat = isWebpSupported ? "webp" : "jpeg";

  const images = getCardImgs(device, format);

  return (
    <section className="pt-12 max-w-300 mx-auto overflow-hidden">
      <TitleLayout title={title} />

      <div className="mt-10 mb-12.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-5">
          {list.map((description: any, index: number) => {
            if (index === 0) {
              return (
                <HowToCard
                  key={index}
                  image1={images[0]}
                  link1="https://apps.apple.com/us/app/prague-cool-pass/id1378275600"
                  image2={images[1]}
                  link2="https://play.google.com/store/apps/details?id=com.bookletia.coolpassprague"
                  stepNumber={index + 1}
                  description={description}
                />
              );
            }
            return (
              <HowToCard
                key={index}
                image1={images[index + 1] || images[4]}
                stepNumber={index + 1}
                description={description}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowToSection;
