"use client";

import { useBreakpoints } from "@/hooks/useBreakpoints";

import { useWebpSupport } from "@/hooks/web/useWebpSupport";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

type SlideFormat = "jpeg" | "webp";
type DeviceType = "desktop" | "mobile";

interface Slides {
  [device: string]: {
    [format in SlideFormat]: string[];
  };
}

const slides: Slides = {
  desktop: {
    jpeg: [
      "/images/optimized/hero-carousel-2-desktop.jpeg",
      "/images/optimized/hero-carousel-4-desktop.jpeg",
      "/images/optimized/hero-carousel-5-desktop.jpeg",
      "/images/optimized/hero-carousel-3-desktop.jpeg",
    ],
    webp: [
      "/images/optimized/hero-carousel-2-desktop.webp",
      "/images/optimized/hero-carousel-4-desktop.webp",
      "/images/optimized/hero-carousel-5-desktop.webp",
      "/images/optimized/hero-carousel-3-desktop.webp",
    ],
  },
  mobile: {
    jpeg: [
      "/images/optimized/hero-carousel-2-mobile.jpeg",
      "/images/optimized/hero-carousel-4-mobile.jpeg",
      "/images/optimized/hero-carousel-5-mobile.jpeg",
      "/images/optimized/hero-carousel-3-mobile.jpeg",
    ],
    webp: [
      "/images/optimized/hero-carousel-2-mobile.webp",
      "/images/optimized/hero-carousel-4-mobile.webp",
      "/images/optimized/hero-carousel-5-mobile.webp",
      "/images/optimized/hero-carousel-3-mobile.webp",
    ],
  },
};

interface SlideProps {
  isMobileLayout: boolean;
}

const SlideContent = ({ isMobileLayout }: SlideProps) => {
  const heightClass = isMobileLayout ? "h-80" : "h-137.5";

  return (
    <div
      className={` absolute z-30 inset-0 flex flex-col pt-30 md:pt-53 px-3 text-white bg-black/30 ${heightClass}`}
    >
      <div className="max-w-290 mx-auto font-arial">
        <h2 className=" text-[26px] md:text-[36px]  lg:text-[48px] leading-[1.3] font-bold uppercase ">
          PRAGUE COOLPASS <br /> CHOICE FOR EVERY TASTE
        </h2>
        <p className="  text-[16px] md:text-[20px]  lg:text-[26px] leading-[1.3] mt-2 font-bold">
          All-inclusive Pass with the largest offer of attractions and
          activities in Prague
        </p>

        {!isMobileLayout && (
          <div className="w-full max-w-sm min-w-50 mt-16">
            <SearchForm />
          </div>
        )}
      </div>
    </div>
  );
};

interface SearchFormProps {
  isMobileLayout?: boolean;
}

const SearchForm = ({ isMobileLayout }: SearchFormProps) => (
  <div
    className={`group relative flex items-center md:space-x-3 px-2 ${
      isMobileLayout && "flex-col"
    }`}
  >
    <input
      className={`w-65 placeholder:text-[#252c3e]/50 text-[#252c3e] text-sm border border-[#DBDBDB] rounded-md pl-2 pr-10 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 shadow-sm focus:shadow bg-white 
      hover:placeholder:text-[#252c3e]
      ${isMobileLayout && "w-full"}`}
      placeholder="Search Attractions"
    />

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`absolute w-5 h-5 transition-colors duration-300  
      ${
        isMobileLayout
          ? "top-2.5 right-4 text-[#252C3E]/50"
          : "right-33 md:right-33 text-[#DBDBDB]"
      } 
      group-hover:text-[#252C3E] hover:text-[#252C3E]`}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
      />
    </svg>

    <button
      className={`w-29 rounded-md bg-[#da4b07] py-2 px-4 border border-transparent text-center text-[15px] font-bold uppercase text-white transition-all shadow-md focus:bg-[#ef5106] focus:shadow-none active:bg-[#ef5106] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none md:ml-2 
      hover:bg-[#ef5106] hover:shadow-lg
      ${isMobileLayout && "w-full mt-2"}`}
      type="button"
    >
      Let's go
    </button>
  </div>
);

const ChoiceLine = () => {
  return (
    <div className="w-full h-9.5 md:h-12.5  bg-[#da4b07] py-2.5 flex items-center">
      <p className="text-white text-[12px] md:text-[14px]  font-bold leading-[130%] max-w-285 mx-auto whitespace-nowrap px-1 overflow-hidden font-open-sans ">
        Since 1992 - Entry to 80+ attractions - The only Pass with National
        Museum and National Gallery - Mobile Pass or Prague Card - App in 17
        languages - Best value
      </p>
    </div>
  );
};

const HeroSlider = () => {
  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;

  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: SlideFormat = isWebpSupported ? "webp" : "jpeg";
  const activeSlides = slides[device][format];

  return (
    <>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        pagination={{ clickable: true }}
        loop
        autoplay={{ delay: 5000 }}
        speed={1200}
        className={`relative w-screen ${!isMobileLayout ? "h-137.5" : "h-80"}`}
      >
        {activeSlides.map((src, index) => (
          <SwiperSlide key={index}>
            <img
              src={src}
              alt={`slide-${index}`}
              className="object-cover w-screen  h-full"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <SlideContent isMobileLayout={isMobileLayout} />
      <ChoiceLine />
      {isMobileLayout && (
        <div className="w-full max-w-xl min-w-50 mt-8">
          <SearchForm isMobileLayout={isMobileLayout} />
        </div>
      )}
    </>
  );
};

export default HeroSlider;
