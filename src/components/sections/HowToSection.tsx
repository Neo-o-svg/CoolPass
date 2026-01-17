"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import { useBreakpoints } from "@/hooks/useBreakpoints";
import TitleLayout from "../layout/TitleLayout";

const SHARED_DECORATIVE = [
  "/images/decorative/dark_app_store.svg",
  "/images/decorative/dark_google_play.svg",
  "/images/decorative/digital_pass.png",
  "/images/decorative/hand_with_phone.png",
  "/images/decorative/PragueCard.png",
];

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
    const content = <img src={src} alt={alt} className={extraClass} />;
    if (!link) return content;

    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="max-h-full flex items-center shrink-0"
      >
        {content}
      </a>
    );
  };

  return (
    <div className="w-full lg:w-67.5 min-h-75.5 lg:h-103.75 flex flex-col items-center">
      <div className="flex items-center justify-center flex-col h-54 mb-4">
        {renderImage(image1, `Step ${stepNumber} primary`, link1)}
        {image2 &&
          renderImage(image2, `Step ${stepNumber} secondary`, link2, "mt-3.75")}
      </div>
      <div className="max-w-[288px] md:w-full">
        <p className="text-center font-bold font-open-sans text-[20px] lg:text-[22px] leading-7.25 text-[#252c3e] mt-1.75">
          {stepNumber}
        </p>
        <p className="mt-1.75 font-open-sans text-[14px] text-[#252c3e] lg:leading-5.75 text-center tracking-tighter hyphens-auto px-2 [text-align-last:center]">
          {description}
        </p>
      </div>
    </div>
  );
};

const RenderCards = ({ list }: { list: string[] }) => {
  return (
    <>
      {list.map((description, index) => {
        const stepNumber = index + 1;
        const isFirst = index === 0;
        const img1 = isFirst
          ? SHARED_DECORATIVE[0]
          : SHARED_DECORATIVE[index + 1] || SHARED_DECORATIVE[4];
        const img2 = isFirst ? SHARED_DECORATIVE[1] : undefined;
        const l1 = isFirst
          ? "https://apps.apple.com/us/app/prague-cool-pass/id1378275600"
          : undefined;
        const l2 = isFirst
          ? "https://play.google.com/store/apps/details?id=com.bookletia.coolpassprague"
          : undefined;

        return (
          <HowToCard
            key={index}
            image1={img1}
            image2={img2}
            link1={l1}
            link2={l2}
            stepNumber={stepNumber}
            description={description}
          />
        );
      })}
    </>
  );
};

const HowToSection = () => {
  const { data } = useSelector((state: RootState) => state.howTo);
  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);

  const langKey = currentLang as keyof typeof data;

  const title =
    titles.header_texts.how_to_use[
      langKey as keyof typeof titles.header_texts.how_to_use
    ];
  const list = data[langKey] ? Object.values(data[langKey]) : [];

  const { isMobile, isTablet } = useBreakpoints();
  const isMobileLayout = isMobile || isTablet;

  if (list.length === 0) return null;

  return (
    <section className="max-w-300 mx-auto overflow-hidden">
      <TitleLayout title={title} />

      <div className="mt-10 mb-12.5">
        {isMobileLayout ? (
          <div className="px-4 md:px-1 relative w-full max-w-[100vw]">
            <Swiper
              modules={[Pagination]}
              speed={600}
              pagination={{ clickable: true }}
              spaceBetween={20}
              breakpoints={{
                320: { slidesPerView: 1 },
                600: { slidesPerView: 2 },
              }}
              className="h-full"
            >
              {list.map((description, index) => (
                <SwiperSlide key={index} className="pb-10 h-auto!">
                  <HowToCard
                    image1={
                      index === 0
                        ? SHARED_DECORATIVE[0]
                        : SHARED_DECORATIVE[index + 1] || SHARED_DECORATIVE[4]
                    }
                    image2={index === 0 ? SHARED_DECORATIVE[1] : undefined}
                    link1={
                      index === 0
                        ? "https://apps.apple.com/us/app/prague-cool-pass/id1378275600"
                        : undefined
                    }
                    link2={
                      index === 0
                        ? "https://play.google.com/store/apps/details?id=com.bookletia.coolpassprague"
                        : undefined
                    }
                    stepNumber={index + 1}
                    description={description as string}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-5">
            <RenderCards list={list} />
          </div>
        )}
      </div>
    </section>
  );
};

export default HowToSection;
