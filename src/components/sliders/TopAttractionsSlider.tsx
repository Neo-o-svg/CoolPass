"use client";

import { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";

const slidesData = {
  sm: {
    jpeg: [
      "/images/optimized/incl_1-sm.jpeg",
      "/images/optimized/incl_10-sm.jpeg",
      "/images/optimized/incl_5-sm.jpeg",
      "/images/optimized/incl_8-sm.jpeg",
      "/images/optimized/incl_7-sm.jpeg",
      "/images/optimized/incl_6-sm.jpeg",
      "/images/optimized/incl_4-sm.jpeg",
      "/images/optimized/incl_3-sm.jpeg",
      "/images/optimized/incl_15-sm.jpeg",
      "/images/optimized/incl_14-sm.jpeg",
      "/images/optimized/incl_13-sm.jpeg",
      "/images/optimized/incl_12-sm.jpeg",
      "/images/optimized/incl_2-sm.jpeg",
      "/images/optimized/incl_11-sm.jpeg",
      "/images/optimized/incl_9-sm.jpeg",
    ],
    webp: [
      "/images/optimized/incl_1-sm.webp",
      "/images/optimized/incl_10-sm.webp",
      "/images/optimized/incl_5-sm.webp",
      "/images/optimized/incl_8-sm.webp",
      "/images/optimized/incl_7-sm.webp",
      "/images/optimized/incl_6-sm.webp",
      "/images/optimized/incl_4-sm.webp",
      "/images/optimized/incl_3-sm.webp",
      "/images/optimized/incl_15-sm.webp",
      "/images/optimized/incl_14-sm.webp",
      "/images/optimized/incl_13-sm.webp",
      "/images/optimized/incl_12-sm.webp",
      "/images/optimized/incl_2-sm.webp",
      "/images/optimized/incl_11-sm.webp",
      "/images/optimized/incl_9-sm.webp",
    ],
  },
};

const AttrSlide = ({
  title,
  subtitle,
  bgImg,
}: {
  title: string;
  subtitle: string;
  bgImg: string;
}) => {
  const [isFavorite, setIsFavorite] = useState(false);

  // Очистка subtitle от тегов <br>, если они придут из JSON
  const cleanSubtitle = subtitle.replace(/<br\s*\/?>/gi, " ");

  return (
    <div
      className="group relative w-67.5 h-51 rounded-[10px] overflow-hidden bg-cover bg-center shadow-md cursor-pointer font-open-sans text-[14px]"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="absolute top-3 right-0 w-48.5 h-6 bg-[#fdca2e] rounded-l-[5px] px-2 flex items-center z-10">
        <span className="text-[#252c3e] ">INCLUDED with CoolPass</span>
      </div>

      <div className="absolute bottom-0 left-0 w-full bg-[#252c3e]/50  transition-all duration-300 ease-in-out h-15 group-hover:h-25 flex flex-col p-3">
        <div className="flex items-center justify-between w-full">
          <p className="text-white uppercase font-bold leading-tight pr-2">
            {title}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="shrink-0 transition-transform active:scale-90"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 26 26"
              fill={isFavorite ? "white" : "none"}
              stroke="white"
              strokeWidth="2"
              strokeLinecap="square"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
          <p className="text-white/90 text-[11px] italic leading-snug line-clamp-6">
            {cleanSubtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

const TopAttractionsSlider = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const { items } = useSelector((state: RootState) => state.attractions);
  const { isWebpSupported } = useWebpSupport();

  const currentLang = "en";
  const bgImages = slidesData.sm[isWebpSupported ? "webp" : "jpeg"];

  if (!items || items.length === 0) return null;

  return (
    <div className="pt-10 px-1 relative">
      <button
        ref={prevRef}
        className="swiper-prev absolute -left-10 top-[60%] -translate-y-1/2 z-10
               w-6 h-6"
      >
        <img src="./images/icons/left-arrow.svg" alt="Left arrow" />
      </button>

      <button
        ref={nextRef}
        className="swiper-next absolute -right-8 top-[60%] -translate-y-1/2 z-10
               w-6 h-6"
      >
        <img src="./images/icons/right-arrow.svg" alt="Right arrow" />
      </button>

      <Swiper
        modules={[Navigation]}
        speed={600}
        loop={false}
        watchOverflow
        slidesPerGroup={3}
        slidesPerView={4}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
          disabledClass: "opacity-40 pointer-events-none",
        }}
        onBeforeInit={(swiper) => {
          if (
            swiper.params.navigation &&
            typeof swiper.params.navigation !== "boolean"
          ) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        className="attr-swiper"
      >
        {items.map((item: any, index: number) => {
          const content = item[currentLang];
          return (
            <SwiperSlide
              key={item.id}
              className="flex justify-center max-w-67 mr-4"
            >
              <AttrSlide
                title={content?.title || "No title"}
                subtitle={content?.subtitle || ""}
                bgImg={bgImages[index % bgImages.length]}
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default TopAttractionsSlider;
