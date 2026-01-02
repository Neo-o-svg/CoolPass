import { useState, useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchLanguages } from "@/store/languagesSlice";
import type { RootState, AppDispatch } from "@/store/store";

import { useBreakpoints } from "@/hooks/useBreakpoints";

import LOGO from "@/assets/images/icons/logo-desktop.svg";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";

const NAV_LINKS = [
  "CoolPass / Card",
  "Attractions",
  "Getting your pass",
  "Plan your trip",
  "Current news",
  "FAQ",
] as const;

const STYLES = {
  navItem:
    "hover:text-gray-300 cursor-pointer transition-colors list-none whitespace-nowrap uppercase shrink " +
    "text-[clamp(10px,1.0vw,16px)] px-1 lg:px-2",
  base_Btn:
    "rounded-sm uppercase flex items-center justify-center tracking-wide transition-colors truncate  w-auto px-4 py-2 lg:px-4 lg:py-2",
  dropdownItem:
    "block w-full text-left px-3 py-1.5 hover:bg-[#3a4463] transition-colors uppercase " +
    "text-[11px]",
};

const SCROLL_HIDE_THRESHOLD = 100;
const DEFAULT_LANGUAGE = "English";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLangId, setSelectedLangId] = useState<string | null>(null);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  const { isMobile, isTablet } = useBreakpoints();
  const isVisible = useHideOnScroll(SCROLL_HIDE_THRESHOLD);

  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useDispatch<AppDispatch>();

  const languages = useSelector((state: RootState) => state.languages.items);
  const status = useSelector((state: RootState) => state.languages.status);

  const BURGER_LINE =
    "absolute w-7 h-0.5 bg-[#DA4B07] rounded transition-all duration-300 ease-in-out";

  const isMobileLayout = isMobile || isTablet;

  const LOGO_SIZE = isMobileLayout ? "h-[25px] w-[78px]" : "h-5 lg:h-7 w-auto";
  const BUTTON_STYLES = isMobileLayout
    ? `${STYLES.base_Btn} h-[35px] text-[16px]`
    : `${STYLES.base_Btn}  text-[clamp(7px,1vw,15px)] font-semibold`;

  const showLangButton = isMobileLayout && !isBurgerOpen;

  useEffect(() => {
    if (languages.length === 0 && status === "idle") dispatch(fetchLanguages());
  }, [languages.length, status, dispatch]);

  useEffect(() => {
    const handleClickOutside = (e: PointerEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleClickOutside);
    return () =>
      document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  const currentDisplayLang = useMemo(() => {
    const selected = languages.find((l) => l._id === selectedLangId);
    if (selected) return selected.title;
    const active = languages.find((l) => l.isActive);
    return active?.title ?? DEFAULT_LANGUAGE;
  }, [languages, selectedLangId]);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 
    ${isVisible ? "translate-y-0" : "-translate-y-full"}
  `}
    >
      <header className="relative bg-[#252c3e]/60 text-white shadow-lg py-3 z-50 font-open-sans">
        <div className="mx-auto px-3 flex items-center gap-[clamp(10px,4vw,30px)] h-9 max-w-312">
          {/* LEFT: Logo + Burger */}
          <div className="flex items-center gap-6 shrink-0">
            {isMobileLayout && (
              <BurgerButton
                isBurgerOpen={isBurgerOpen}
                onToggle={() => setIsBurgerOpen((prev) => !prev)}
                lineClass={BURGER_LINE}
              />
            )}

            <img src={LOGO} alt="CoolPass logo" className={LOGO_SIZE} />
          </div>

          {/* CENTER: Navigation */}
          <nav className="hidden md:block flex-1">
            <ul className="flex items-center justify-center space-x-1 lg:space-x-3 xl:space-x-4 m-0 p-0">
              {NAV_LINKS.map((link) => (
                <li key={link} className={STYLES.navItem}>
                  {link}
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT: Actions */}
          <div
            className={`flex items-center space-x-4 ${
              isMobileLayout ? "ml-auto" : ""
            }`}
          >
            <a
              href="#"
              className={`${BUTTON_STYLES} ${
                isBurgerOpen && "hidden"
              } bg-[#DA4B07] hover:bg-[#ef5106] w-35.25 font-semibold `}
            >
              Buy Online
            </a>

            <div ref={dropdownWrapperRef} className="relative">
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`${BUTTON_STYLES} ${
                  showLangButton && "hidden"
                } bg-[#252c3e]/80 space-x-2  hover:bg-[#2f384f] w-35.25`}
              >
                <span>{currentDisplayLang}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isOpen && languages.length > 0 && (
                <div className="absolute right-0 mt-2 w-full bg-[#252c3e] text-white rounded shadow-2xl py-1 z-50 border border-[#252c3e]">
                  {languages.map((lang) => (
                    <button
                      key={lang._id}
                      className={STYLES.dropdownItem}
                      onClick={() => {
                        setSelectedLangId(lang._id);
                        setIsOpen(false);
                      }}
                    >
                      {lang.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {(isMobile || isTablet) && (
        <div
          className={`
          fixed top-0 left-0 w-full h-screen
          bg-[#727580]
          pt-18 z-40
          transform transition-all duration-500 ease-in-out
          text-white
          ${
            isBurgerOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0"
          }
          pointer-events-${isBurgerOpen ? "auto" : "none"}
        `}
        >
          <ul className="flex flex-col items-center py-3 font-open-sans">
            {NAV_LINKS.map((link) => (
              <li
                key={link}
                className="px-4 py-3 uppercase hover:bg-[#2f384f] text-[16px] font-bold"
                onClick={() => setIsBurgerOpen(false)}
              >
                {link}
              </li>
            ))}

            <a
              href="#"
              className={`${BUTTON_STYLES} bg-[#DA4B07] hover:bg-[#ef5106] mt-4 w-64.5 text-[16px] leading-5.25 font-bold`}
            >
              Buy Online
            </a>
          </ul>
        </div>
      )}
    </div>
  );
}

type BurgerButtonProps = {
  isBurgerOpen: boolean;
  onToggle: () => void;
  lineClass: string;
};

function BurgerButton({
  isBurgerOpen,
  onToggle,
  lineClass,
}: BurgerButtonProps) {
  return (
    <button onClick={onToggle} className="relative w-7 h-7 z-60">
      <span
        className={`${lineClass} ${
          isBurgerOpen ? "rotate-45 top-1/2" : "top-1.5"
        }`}
      />
      <span
        className={`${lineClass} ${isBurgerOpen ? "opacity-0 scale-0" : ""}`}
      />
      <span
        className={`${lineClass} ${
          isBurgerOpen ? "-rotate-45 top-1/2" : "top-5.5"
        }`}
      />
    </button>
  );
}
