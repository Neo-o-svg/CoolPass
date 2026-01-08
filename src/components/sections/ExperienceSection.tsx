"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { useState, useRef, useEffect } from "react";

import TitleLayout from "../layout/TitleLayout";

interface DetailsProps {
  title: string;
  text: string;
  isOpen: boolean;
  onClick: () => void;
}

const DetailsLayout = ({ title, text, isOpen, onClick }: DetailsProps) => {
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [text, isOpen]);

  return (
    <div className="group pb-0.5 overflow-hidden w-full">
      <div
        className="bg-[#252c3e] w-full lg:max-w-164.25 min-h-17.5 lg:h-22.5 flex items-center px-5 cursor-pointer transition-colors hover:bg-[#2d354a]"
        onClick={onClick}
      >
        <div className="flex items-center w-full justify-between py-4 lg:py-0">
          <h4 className="text-[15px] md:text-[16px] lg:text-[18px] leading-tight lg:leading-5.75 font-semibold text-white uppercase font-open-sans">
            {title}
          </h4>
        </div>
      </div>

      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? `${contentHeight}px` : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div
          ref={contentRef}
          className="w-full lg:max-w-164.25 px-5 py-4 lg:py-6"
        >
          <p className="font-open-sans lleading-normal] lg:leading-5.75 text-[13px] lg:text-[14px] text-[#252527] whitespace-pre-line">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const { data } = useSelector((state: RootState) => state.experience);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const list = data[currentLang] || [];

  const [openIndex, setOpenIndex] = useState<number>(0);

  const { titles } = useSelector((state: RootState) => state.headerTitles);
  const title =
    titles.header_texts.experience_prague[
      currentLang as keyof typeof titles.header_texts.experience_prague
    ];

  if (list.length === 0) return null;

  return (
    <section className="mt-10 max-w-360 mx-auto overflow-hidden">
      <TitleLayout title={title} />
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16.75 items-center lg:items-start px-1">
        <div className="flex flex-col w-full lg:w-auto order-2 lg:order-1">
          {list.map((item, index) => (
            <DetailsLayout
              key={index}
              title={item.title}
              text={item.text}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(index)}
            />
          ))}
        </div>

        <div className="relative pt-6 lg:pt-10 order-1 lg:order-2 flex justify-center w-full lg:w-auto">
          <div className="relative scale-90 md:scale-100">
            <img
              src="./images/decorative/mobile.png"
              alt="Iphone"
              className="relative z-10 max-w-70 md:max-w-full h-auto"
            />

            <img
              src="./images/decorative/PragueCard.png"
              alt="Prague Card"
              className="absolute bottom-20  -right-28 lg:-right-50 z-0 max-w-45 lg:max-w-66 max-h-44 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
