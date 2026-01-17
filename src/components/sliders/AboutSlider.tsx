import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import FiveActiveStars from "../layout/FiveActiveStars";
import FourActiveStars from "../layout/FourActiveStars";
import { Link } from "react-router-dom";

interface AboutButtonProps {
  text: string;
}

const AboutButton = ({ text }: AboutButtonProps) => {
  return (
    <Link to="/under-construction">
      <button
        className="
      w-full sm:w-auto sm:min-w-47.5 
      min-h-12 
      py-3 px-5 
      flex items-center justify-center
      border border-[#252c3e] border-solid 
      hover:border-[#dbdbdb] transition-colors duration-300 ease-in-out 
      text-[#252c3e] text-[14px] md:text-[15px] leading-tight font-bold 
      rounded-[5px] font-open-sans text-center uppercase cursor-pointer
    "
      >
        {text}
      </button>
    </Link>
  );
};

interface AboutCardInt {
  isFiveStars: boolean;
  title: string;
  date: string;
  review: string;
  user: string;
  more: string;
  less: string;
}

const AboutCard = ({
  isFiveStars,
  title,
  date,
  review,
  user,
  more,
  less,
}: AboutCardInt) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const characterLimit = 100;
  const shouldShowButton = review && review.trim().length > characterLimit;

  return (
    <div className="flex flex-col font-open-sans text-[#252c3e] w-full max-w-88.75 min-h-69.5 md:pl-8 h-full mx-auto px-4 md:px-0">
      <div className="shrink-0">
        {isFiveStars ? <FiveActiveStars /> : <FourActiveStars />}
      </div>

      <h2 className="text-[17px] md:text-[18px] leading-5.75 mt-3 font-bold">
        {title}
      </h2>

      <p className="font-semibold text-[12px] leading-4 opacity-90 mt-2.5">
        {date}
      </p>

      <div className="mt-2.5 grow">
        <p
          className={`${
            !isExpanded ? "line-clamp-2" : ""
          } wrap-break-word text-[12px] leading-4`}
        >
          {review}
        </p>
        {shouldShowButton && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="opacity-80 font-bold mt-1 hover:underline cursor-pointer text-[12px]"
          >
            {isExpanded ? `${less}` : `${more}`}
          </button>
        )}
      </div>

      <span className="opacity-60 text-[12px] leading-4 pt-4 md:pt-6.75 mt-auto pb-2">
        {user}
      </span>
    </div>
  );
};

const AboutSlider = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const { less_more_text, reviews, buttons } = useSelector(
    (state: RootState) => state.reviews
  );
  const { currentLang } = useSelector((state: RootState) => state.header_menu);

  const seeAllText =
    buttons.see_all_reviews[
      currentLang as keyof typeof buttons.see_all_reviews
    ];
  const writeReviewText =
    buttons.write_your_review[
      currentLang as keyof typeof buttons.write_your_review
    ];

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className="relative">
      <button
        ref={prevRef}
        className="swiper-prev absolute  xl:-left-10 top-[35%] -translate-y-1/2 z-10 w-6 h-6 disabled:opacity-30 cursor-pointer hidden md:block"
      >
        <img
          src="./images/icons/right-arrow.svg"
          className="rotate-180"
          alt="Left arrow"
        />
      </button>

      <button
        ref={nextRef}
        className="swiper-next absolute right-1 xl:-right-7 top-[35%] -translate-y-1/2 z-10 w-6 h-6 disabled:opacity-30 cursor-pointer hidden md:block"
      >
        <img src="./images/icons/right-arrow.svg" alt="Right arrow" />
      </button>

      <div className="relative px-2 md:px-1 pb-12 w-full max-w-[100vw]">
        <Swiper
          modules={[Navigation]}
          speed={600}
          loop={false}
          watchOverflow
          spaceBetween={20}
          slidesPerView={1}
          slidesPerGroup={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              slidesPerGroup: 1,
            },
            1140: {
              slidesPerView: 3,
              slidesPerGroup: 3,
            },
          }}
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
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex + 1);
          }}
          className="pb-6"
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index} className="h-auto">
              <AboutCard
                isFiveStars={item.rating === 5}
                title={
                  item.translations.summary[
                    currentLang as keyof typeof item.translations.summary
                  ]
                }
                date={
                  item.translated_date[
                    currentLang as keyof typeof item.translated_date
                  ]
                }
                review={
                  item.translations.full_text[
                    currentLang as keyof typeof item.translations.full_text
                  ] || item.translations.full_text.en
                }
                user={`${
                  item.translated_name[
                    currentLang as keyof typeof item.translated_name
                  ]
                }, ${
                  item.translated_country[
                    currentLang as keyof typeof item.translated_country
                  ]
                }`}
                more={
                  less_more_text.more[
                    currentLang as keyof typeof less_more_text.more
                  ]
                }
                less={
                  less_more_text.less[
                    currentLang as keyof typeof less_more_text.less
                  ]
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center items-center mt-2 mb-4 font-open-sans text-[#da4b07] text-[14px] font-bold md:hidden">
          <span>{activeIndex}</span>
          <span className="mx-1 text-[#252c3e]/20">/</span>
          <span className="text-[#252c3e]/20">{reviews.length}</span>
        </div>

        <div className="mt-6 md:mt-10 flex flex-col sm:flex-row items-stretch justify-end gap-3 md:gap-4">
          <AboutButton text={seeAllText} />
          <AboutButton text={writeReviewText} />
        </div>
      </div>
    </div>
  );
};

export default AboutSlider;
