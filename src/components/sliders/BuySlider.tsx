import { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { Link } from "react-router-dom";

interface BuyCardProps {
  title: string;
  subtitle: string;
  adult_label: string;
  price_label: string;
  adult_price: string;
  student_child_label: string;
  student_child_price: string;
  complete_booking: string;
  your_price_label: string;
}

const Counter = ({ count, onIncrease, onDecrease }: any) => (
  <div className="flex items-center">
    <button
      onClick={onDecrease}
      className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 cursor-pointer hover:opacity-70 transition-opacity"
    >
      <span className="w-3 md:w-4 h-px bg-[#252c3e] rounded-full"></span>
    </button>
    <div className="flex items-center justify-center w-8 md:w-12">
      <p className="font-bold text-[16px] md:text-[18px]">{count}</p>
    </div>
    <button
      onClick={onIncrease}
      className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 cursor-pointer hover:opacity-70 transition-opacity"
    >
      <span className="w-3 md:w-4 h-px bg-[#252c3e] rounded-full"></span>
      <span className="w-px h-3 md:h-4 bg-[#252c3e] rounded-full absolute"></span>
    </button>
  </div>
);

const BuyCard = ({
  title,
  subtitle,
  adult_label,
  price_label,
  adult_price,
  student_child_label,
  student_child_price,
  complete_booking,
  your_price_label,
}: BuyCardProps) => {
  const [adultCount, setAdultCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);

  const totalPrice =
    adultCount * +adult_price + studentCount * +student_child_price;

  return (
    <div className="w-full max-w-88.75 mx-auto rounded-[10px] font-open-sans border border-gray-100 md:border-none">
      {/* Header */}
      <div className="p-4 md:p-6 flex flex-col items-center text-white bg-[#252c3e] rounded-t-[10px]">
        <h2 className="text-[20px] md:text-[26px] leading-tight uppercase font-bold text-center">
          {title}
        </h2>
        <p className="font-semibold text-[12px] md:text-[14px] mt-2">
          {subtitle}
        </p>
      </div>

      {/* Body */}
      <div className="p-4 bg-white relative">
        <span className="hidden md:block absolute top-2 left-0 right-0 text-center text-[12px] md:text-[14px] uppercase font-semibold ">
          {price_label}
        </span>

        <div className="flex flex-col gap-6 mt-8">
          {/* Adult Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
            {/* Container for Text and Counter on mobile devices */}
            <div className="flex items-center justify-between md:flex-1">
              <p className="font-semibold text-[14px] md:text-[16px] leading-tight md:w-20">
                {adult_label}
              </p>

              {/* On desktop, the counter will be at the very end of the line; on mobile, it will be to the right of the text */}
              <div className="md:hidden">
                <Counter
                  count={adultCount}
                  onIncrease={() => setAdultCount((prev) => prev + 1)}
                  onDecrease={() =>
                    setAdultCount((prev) => Math.max(0, prev - 1))
                  }
                />
              </div>
            </div>

            {/* Price: on mobile devices on the right, on desktop in the center */}
            <p className="text-right md:text-center font-semibold  md:font-bold text-[14px] md:text-[16px] uppercase text-[#252c3e]">
              <span className="inline md:hidden normal-case font-medium">
                Price:
              </span>{" "}
              {adult_price} EUR
            </p>

            {/* Desktop counter (appears only from md) */}
            <div className="hidden md:block">
              <Counter
                count={adultCount}
                onIncrease={() => setAdultCount((prev) => prev + 1)}
                onDecrease={() =>
                  setAdultCount((prev) => Math.max(0, prev - 1))
                }
              />
            </div>
          </div>

          <div className="h-px bg-gray-100 w-full md:hidden" />

          {/* Student Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
            <div className="flex items-center justify-between md:flex-1">
              <p className="font-semibold text-[14px] md:text-[16px] leading-tight md:w-20">
                {student_child_label}
              </p>

              <div className="md:hidden">
                <Counter
                  count={studentCount}
                  onIncrease={() => setStudentCount((prev) => prev + 1)}
                  onDecrease={() =>
                    setStudentCount((prev) => Math.max(0, prev - 1))
                  }
                />
              </div>
            </div>

            <p className="text-right md:text-center font-semibold md:font-bold text-[14px] md:text-[16px] uppercase text-[#252c3e]">
              <span className="inline md:hidden normal-case font-medium">
                Price:
              </span>{" "}
              {student_child_price} EUR
            </p>

            <div className="hidden md:block">
              <Counter
                count={studentCount}
                onIncrease={() => setStudentCount((prev) => prev + 1)}
                onDecrease={() =>
                  setStudentCount((prev) => Math.max(0, prev - 1))
                }
              />
            </div>
          </div>
        </div>

        {/* Total Price */}
        <div className="flex items-center justify-end md:justify-center mt-6 md:mt-8 py-3 md:py-4 text-[16px] md:text-[18px]">
          <p>{your_price_label}:</p>
          <p className="ml-2 font-bold uppercase">
            {totalPrice.toFixed(2)} EUR
          </p>
        </div>
      </div>

      {/* Footer Button */}
      <Link to="/under-construction">
        <button className="w-full h-12 md:h-15 bg-[#da4b07] hover:bg-[#ef5106] transition-colors rounded-b-[10px] flex items-center justify-center group">
          <span className="text-white font-semibold text-[13px] md:text-[15px] uppercase tracking-wide">
            {complete_booking}
          </span>
        </button>
      </Link>
    </div>
  );
};

const BuySlider = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const { cards, additionalInfo } = useSelector(
    (state: RootState) => state.buyCard
  );
  const { currentLang } = useSelector((state: RootState) => state.header_menu);

  const infoData = additionalInfo[currentLang as keyof typeof additionalInfo];
  const infoItems = Object.values(infoData);

  const textColumns = [infoItems.slice(0, 2), infoItems.slice(2, 3)];

  const ageItems = infoItems.slice(3);

  return (
    <div className="relative">
      <button
        ref={prevRef}
        className="swiper-prev absolute left-1 xl:-left-10 top-[35%] -translate-y-1/2 z-10 w-6 h-6  hidden md:block"
      >
        <img
          src="./images/icons/right-arrow-orange.svg"
          className="rotate-180"
          alt="Left arrow"
        />
      </button>

      <button
        ref={nextRef}
        className="swiper-next absolute right-1 xl:-right-7 top-[35%] -translate-y-1/2 z-10 w-6 h-6 hidden md:block"
      >
        <img src="./images/icons/right-arrow-orange.svg" alt="Right arrow" />
      </button>

      <div className="px-4 md:px-1 relative pb-12 w-full max-w-[100vw]">
        <Swiper
          modules={[Navigation, Pagination]}
          speed={600}
          loop={false}
          pagination={{ clickable: true }}
          spaceBetween={20}
          breakpoints={{
            320: {
              slidesPerView: 1,
              slidesPerGroup: 1,
            },
            640: {
              slidesPerView: 2,
              slidesPerGroup: 1,
            },
            1024: {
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
          className="h-auto md:h-115"
        >
          {cards.map((card) => {
            const content =
              card.translations[currentLang as keyof typeof card.translations];
            return (
              <SwiperSlide key={card.id} className="pb-10 md:pb-0">
                <BuyCard
                  title={content.card_type}
                  subtitle={content.subtitle}
                  adult_label={content.adult_label}
                  price_label={content.price_label}
                  adult_price={content.adult_price}
                  student_child_label={content.student_child_label}
                  student_child_price={content.student_child_price}
                  complete_booking={content.complete_booking}
                  your_price_label={content.your_price_label}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Bottom text information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {/* The first two columns with bullets remain unchanged */}
          {textColumns.map((column, colIndex) => (
            <div
              key={colIndex}
              className="flex flex-col font-open-sans text-[12px] leading-4 text-[#252527] gap-2.75"
            >
              {column.map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <img
                    src="./images/icons/list-bullet.svg"
                    className="w-1 h-2 mt-2 shrink-0 object-contain"
                    alt="bullet"
                  />
                  <p className="text-[12px] text-[#252c3e] leading-relaxed">
                    {text as string}
                  </p>
                </div>
              ))}
            </div>
          ))}

          {/* New logic for age categories */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-x-4 md:gap-0">
            {/* Column 1 on mobile (Odd: 1st and 3rd elements are Adult and Child) */}
            <div className="flex flex-col">
              {ageItems
                .filter((_, i) => i % 2 === 0)
                .map((text, i) => (
                  <div key={i} className="mb-2.5">
                    <p className="text-[13px] md:text-[14px] font-bold text-[#252c3e] uppercase tracking-wide leading-tight">
                      {text as string}
                    </p>
                  </div>
                ))}
            </div>

            {/* Column 2 on mobile (Even: 2nd element - Student) */}
            <div className="flex flex-col">
              {ageItems
                .filter((_, i) => i % 2 !== 0)
                .map((text, i) => (
                  <div key={i} className="mb-2.5">
                    <p className="text-[13px] md:text-[14px] font-bold text-[#252c3e] uppercase tracking-wide leading-tight">
                      {text as string}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuySlider;
