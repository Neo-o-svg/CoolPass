"use client";

import { useState, useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useBreakpoints } from "@/hooks/useBreakpoints";
import { useWebpSupport } from "@/hooks/web/useWebpSupport";
import { Link } from "react-router-dom";

// --- API TYPES ---
interface OSMElement {
  id: number;
  tags?: {
    name?: string;
    [key: string]: string | undefined;
  };
}

interface AttractionResult {
  id: string;
  name: string;
}

// --- CONFIGURATION & TYPES ---
type SlideFormat = "jpeg" | "webp";
type DeviceType = "desktop" | "mobile";

const slides = {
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

// --- SEARCH COMPONENT ---
interface SearchFormProps {
  isMobileLayout?: boolean;
  placeholder: string;
  ctaText: string;
  nothing_text: string;
}

const SearchForm = ({
  isMobileLayout,
  placeholder,
  ctaText,
  nothing_text,
}: SearchFormProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AttractionResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { currentLang } = useSelector((state: RootState) => state.header_menu);

  // Close dropdown when clicking outside the search area
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Main search logic using Overpass API
  const handleSearch = async (val: string) => {
    if (!val.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);

    // Overpass query: searching for attractions within the Prague area
    const osmQuery = `
      [out:json][timeout:15];
      area["name"="Praha"]->.a;
      (
        node["tourism"~"attraction|museum|viewpoint|gallery|artwork"](area.a);
        way["tourism"~"attraction|museum|viewpoint|gallery|artwork"](area.a);
      );
      out tags;
    `;

    try {
      const response = await fetch(
        `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(
          osmQuery
        )}`
      );
      const data = await response.json();
      const searchLower = val.toLowerCase();

      const filtered: AttractionResult[] = data.elements
        .filter((el: OSMElement) => {
          if (!el.tags) return false;
          // Check for matches in all language tags (name, name:en, name:ru, etc.)
          return Object.keys(el.tags).some(
            (tagKey: string) =>
              tagKey.startsWith("name") &&
              el.tags![tagKey]?.toLowerCase().includes(searchLower)
          );
        })
        .map((el: OSMElement) => {
          // Select name based on user language, fallback to default name
          const displayName =
            el.tags?.[`name:${currentLang}`] || el.tags?.name || "Unknown";
          return { id: el.id.toString(), name: displayName };
        })
        // Remove duplicates by name
        .filter(
          (value: AttractionResult, index: number, self: AttractionResult[]) =>
            index === self.findIndex((t) => t.name === value.name)
        )
        // Sort alphabetically based on the current language's locale rules
        .sort((a: AttractionResult, b: AttractionResult) =>
          a.name.localeCompare(b.name, currentLang)
        );

      setResults(filtered);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Debounce logic (400ms delay) to prevent excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query) handleSearch(query);
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div
        className={`group relative flex items-center md:space-x-3 px-2 ${
          isMobileLayout ? "flex-col gap-2" : ""
        }`}
      >
        <div className="relative w-full md:w-70">
          <input
            className="w-full md:w-67.5 md:h-9.25 placeholder:text-[#252c3e]/70 text-[16px] text-[#252c3e] border border-[#DBDBDB] rounded-md pl-4 pr-10 py-3 shadow-sm bg-white focus:outline-none focus:ring-0"
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
          />
          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center">
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-[#da4b07] border-t-transparent rounded-full " />
            ) : (
              <svg
                className="w-5 h-5 text-[#DBDBDB]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" />
              </svg>
            )}
          </div>
        </div>

        <Link
          to="/under-construction"
          className={`bg-[#da4b07] hover:bg-[#ef5106] transition-all ease-in-out duration-300 text-white rounded-[5px] text-[15px] py-2 md:py-0 font-semibold font-open-sans uppercase shadow-md flex items-center justify-center ${
            isMobileLayout ? "w-full" : "w-26 h-9.25"
          }`}
        >
          {ctaText}
        </Link>
      </div>

      {/* DROPDOWN RESULTS (DISPLAYED ABOVE ALL CONTENT) */}
      {showResults && query.trim() !== "" && (
        <div className="absolute left-2 right-2 md:left-2 md:w-80 lg:w-96 mt-1 bg-white border border-gray-200 rounded-md shadow-2xl z-999 max-h-72 overflow-y-auto">
          {results.length > 0 ? (
            results.map((item) => (
              <button
                key={item.id}
                className="w-full text-left px-4 py-3 text-sm text-[#252c3e] hover:bg-orange-50 border-b border-gray-50 last:border-0 transition-colors"
                onClick={() => {
                  setQuery(item.name);
                  setShowResults(false);
                }}
              >
                {item.name}
              </button>
            ))
          ) : !isLoading ? (
            <div className="px-4 py-4 text-sm text-gray-500 text-center italic">
              {nothing_text}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

// --- MAIN HERO SLIDER ---
const HeroSlider = () => {
  const { data } = useSelector((state: RootState) => state.hero);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: SlideFormat = isWebpSupported ? "webp" : "jpeg";
  const activeSlides = slides[device][format];

  // Translation helper function
  const t = (field: { translations: Record<string, string> } | any) =>
    field?.translations?.[currentLang] || field?.translations?.en || "";

  return (
    <div className="relative">
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          pagination={{ clickable: true }}
          loop
          autoplay={{ delay: 5000 }}
          speed={1200}
          className={`w-screen ${!isMobileLayout ? "h-137.5" : "h-80"}`}
        >
          {activeSlides.map((src: string, index: number) => (
            <SwiperSlide key={index} className="relative">
              <img
                src={src}
                alt="Prague background"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-black/30 z-10" />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Text content over the slider */}
        <div className="absolute z-30 inset-0 flex flex-col pt-24 md:pt-50 xl:pt-50 px-4 text-white pointer-events-none">
          <div className="max-w-285 mx-auto w-full pointer-events-auto md:pl-15.5 xl:pl-5.5">
            <h2 className="text-[28px] md:text-[42px] lg:text-[48px] font-arial leading-tight font-bold uppercase drop-shadow-lg">
              {t(data.brand_name)} <br /> {t(data.tagline)}
            </h2>
            <p className="text-[16px] md:text._[22px] lg:text-[26px] mt-2 font-arial font-bold drop-shadow-md">
              {t(data.description)}
            </p>
            {!isMobileLayout && (
              <div className="mt-15.25">
                <SearchForm
                  placeholder={t(data.search_placeholder)}
                  ctaText={t(data.cta_button)}
                  nothing_text={t(data.nothing_found)}
                />
              </div>
            )}
          </div>
        </div>

        {/* Orange features bar */}
        <div className="w-full min-h-10 bg-[#da4b07] py-2 flex items-center justify-center relative z-20 ">
          <p className="text-white text-[12px] md:text-[14px] font-bold md:ml-15 lg:ml-7 md:mr-2 xl:mr-0 xl:-ml-15 text-center md:text-start px-3 md:px-0 max-w-[1160px]">
            {t(data.features)?.split(";").join(" - ")}
          </p>
        </div>

        {/* Mobile search form layout */}
        {isMobileLayout && (
          <div className="w-full px-4 mt-6">
            <SearchForm
              isMobileLayout={true}
              placeholder={t(data.search_placeholder)}
              ctaText={t(data.cta_button)}
              nothing_text={t(data.nothing_found)}
            />
          </div>
        )}
      </div>
      <div className="absolute min-[300px]:top-[58%] min-[520px]:top-[62%] md:top-[90%] left-1/2 -translate-x-1/2 w-full max-w-285 px-4 z-40 pointer-events-none">
        <div className="relative w-full">
          <p className="absolute right-0 bottom-1 md:bottom-5 lg:bottom-0 font-open-sans text-[11px] md:text-[12px] text-[#f9f9fb]/80 leading-none text-right drop-shadow-md whitespace-nowrap">
            {t(data.photo_text)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
