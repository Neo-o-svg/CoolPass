import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { useState, useRef, useEffect } from "react";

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
    <div className="group pb-0.5 overflow-hidden">
      <div
        className="bg-[#252c3e] w-164.25 h-22.5 flex items-center px-5 cursor-pointer transition-colors hover:bg-[#2d354a]"
        onClick={onClick}
      >
        <div className="flex items-center w-full justify-between">
          <h4 className="text-[18px] leading-5.75 font-semibold text-white uppercase font-open-sans">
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
        <div ref={contentRef} className="w-164.25 px-5 py-6">
          <p className="font-open-sans leading-5.75 text-[14px] text-[#252527] whitespace-pre-line">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const { data } = useSelector((state: RootState) => state.experience);
  const currentLang = "en";
  const list = data[currentLang] || [];

  const [openIndex, setOpenIndex] = useState<number>(0);

  if (list.length === 0) return null;

  return (
    <section className="mt-10">
      <h3 className="text-[#252c3e] uppercase text-[22px] leading-[130%] font-bold font-open-sans mb-7.5">
        EXPERIENCE PRAGUE WITH COOLPASS BENEFITS
      </h3>
      <div className="flex gap-16.75 items-start">
        <div className="flex flex-col">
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

        <div className="relative pt-10">
          <img
            src="./images/decorative/mobile.png"
            alt="Iphone"
            className="relative z-10"
          />

          <img
            src="./images/decorative/PragueCard.png"
            alt="Prague Card"
            className="absolute bottom-20 -right-50 z-0  max-w-66 max-h-44 object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
