"use client";

import { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";
import { Link } from "react-router-dom";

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

interface AttrSlideInt {
  title: string;
  subtitle: string;
  bgImg: string;
  incl_text: string;
}

const AttrSlide = ({ title, subtitle, bgImg, incl_text }: AttrSlideInt) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const cleanSubtitle = subtitle.replace(/<br\s*\/?>/gi, " ");

  return (
    <Link to="/under-construction">
      <div
        className="group relative w-full h-51 rounded-[10px] overflow-hidden bg-cover bg-center shadow-md cursor-pointer font-open-sans text-[14px]"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute top-3 right-0 w-48.5 h-6 bg-[#fdca2e] rounded-l-[5px] px-2 flex items-center z-10">
          <span className="text-[#252c3e] text-[14px] font-open-sans leading-5.75 whitespace-nowrap">
            {incl_text}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-[#252c3e]/50 transition-all duration-300 ease-in-out h-15 group-hover:h-28 flex flex-col p-3">
          <div className="flex items-center justify-between w-full">
            <p className="text-white uppercase font-bold leading-tight pr-2 line-clamp-2">
              {title}
            </p>
            <button
              onClick={(e) => {
                e.preventDefault();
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
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
          <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
            <p className="text-white/90 text-[11px] italic leading-snug line-clamp-4">
              {cleanSubtitle}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

const TopAttractionsSlider = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [_, setInit] = useState(false);

  const { items, includedText } = useSelector(
    (state: RootState) => state.attractions
  );
  const { isWebpSupported } = useWebpSupport();

  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const bgImages = slidesData.sm[isWebpSupported ? "webp" : "jpeg"];

  if (!items || items.length === 0) return null;

  return (
    <div className="relative">
      <button
        ref={prevRef}
        className="swiper-prev absolute -left-1 xl:-left-10 top-[55%] -translate-y-1/2 z-10 w-6 h-6 disabled:opacity-30 cursor-pointer hidden md:block "
      >
        <img
          src="./images/icons/right-arrow.svg"
          className="rotate-180"
          alt="Left arrow"
        />
      </button>

      <button
        ref={nextRef}
        className="swiper-next absolute -right-1  xl:-right-7 top-[55%] -translate-y-1/2 z-10 w-6 h-6 disabled:opacity-30 cursor-pointer hidden md:block"
      >
        <img src="./images/icons/right-arrow.svg" alt="Right arrow" />
      </button>

      <div className="relative max-w-[99vw] w-full  overflow-x-hidden ">
        <Swiper
          modules={[Navigation]}
          speed={1500}
          watchOverflow
          grabCursor={true}
          slidesPerView={1.2}
          spaceBetween={10}
          breakpoints={{
            340: { slidesPerView: 1, spaceBetween: 20, centeredSlides: false },
            500: { slidesPerView: 2, spaceBetween: 20, centeredSlides: false },
            700: { slidesPerView: 2, spaceBetween: 24, centeredSlides: false },
            1280: {
              slidesPerView: 4,
              spaceBetween: 30,
              centeredSlides: false,
              slidesPerGroup: 3,
            },
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
            disabledClass: "opacity-0 pointer-events-none",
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
          onInit={() => setInit(true)}
          className="attr-swiper pb-0!"
        >
          {items.map((item: any, index: number) => {
            const content = item[currentLang];
            const incl_text =
              includedText[currentLang as keyof typeof includedText];
            return (
              <SwiperSlide key={item.id} className="flex justify-center h-auto">
                <div className=" w-full px-2">
                  <AttrSlide
                    title={content?.title || "No title"}
                    subtitle={content?.subtitle || ""}
                    bgImg={bgImages[index % bgImages.length]}
                    incl_text={incl_text}
                  />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default TopAttractionsSlider;
