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
        className={`max-h-full object-contain ${extraClass}`}
      />
    );

    return link ? (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="max-h-full flex items-center"
      >
        {content}
      </a>
    ) : (
      content
    );
  };

  return (
    <div className="w-67.5 h-103.75 flex flex-col">
      <div className="flex items-center justify-center flex-col h-48 mb-4">
        {renderImage(image1, `Step ${stepNumber} primary`, link1)}

        {image2 &&
          renderImage(image2, `Step ${stepNumber} secondary`, link2, "mt-3.75")}
      </div>

      <p className="text-center font-bold font-open-sans text-[22px] leading-7.25 text-[#252c3e] mt-1.75">
        {stepNumber}
      </p>

      <p className="mt-1.75 font-open-sans text-[14px] text-[#252c3e] leading-5.75 text-center">
        {description}
      </p>
    </div>
  );
};

const HowToSection = () => {
  const { data } = useSelector((state: RootState) => state.howTo);
  const currentLang = "en";
  const list = data[currentLang] ? Object.values(data[currentLang]) : [];

  if (list.length === 0) return null;

  const { isWebpSupported } = useWebpSupport();
  const { isMobile, isTablet } = useBreakpoints();

  const isMobileLayout = isMobile || isTablet;
  const device: DeviceType = isMobileLayout ? "mobile" : "desktop";
  const format: CardBgFormat = isWebpSupported ? "webp" : "jpeg";

  const title = "HOW TO USE PRAGUE COOLPASS — FEW EASY STEPS";
  const images = getCardImgs(device, format);

  return (
    <section className="pt-12">
      <TitleLayout title={title} />

      <div className="flex gap-8 justify-center flex-wrap mt-10 px-1">
        <div className="grid grid-cols-4 gap-5 mb-12.5">
          {list.map((description, index) => {
            if (index === 0) {
              return (
                <HowToCard
                  key={index}
                  image1={images[0]}
                  link1="https://apps.apple.com/us/app/prague-cool-pass/id1378275600" // App Store
                  image2={images[1]}
                  link2="https://play.google.com/store/apps/details?id=com.bookletia.coolpassprague" // Google Play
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
