"use client";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/store/store";
import { setLanguage } from "@/store/headerMenuSlice";
import { useState, useEffect, useRef } from "react";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";
import LOGO from "@/assets/images/icons/logo-desktop.svg";
import { Link } from "react-router-dom";

const LANGUAGES = [
  { label: "English", code: "en" },
  { label: "Čeština", code: "cs" },
  { label: "Deutsch", code: "de" },
  { label: "Español", code: "es" },
  { label: "Italiano", code: "it" },
  { label: "Français", code: "fr" },
  { label: "Русский", code: "ru" },
  { label: "Polski", code: "pl" },
];

const STYLES = {
  navItem:
    "cursor-pointer list-none uppercase md:text-[10px] lg:text-[12px] xl:text-[14px] mx-[10px] whitespace-normal overflow-wrap: break-words [word-break:break-word] [hyphens:auto] leading-[1.1] text-center transition-opacity hover:opacity-80 flex items-center justify-center max-w-[120px]",

  base_Btn:
    "rounded-[5px] uppercase flex items-center justify-center tracking-wide transition-colors px-4 py-1 lg:min-w-[130px] min-h-[35px] w-auto whitespace-normal flex-shrink-0 text-center leading-tight",

  dropdownItem:
    "block w-full text-left px-3 py-1.5 hover:bg-[#3a4463] transition-colors text-[14px]",
};

const BURGER_LINE =
  "absolute w-7 h-0.5 bg-[#DA4B07] rounded transition-all duration-300 ease-in-out";

const Header = () => {
  const dispatch = useDispatch();
  const { data, currentLang } = useSelector(
    (state: RootState) => state.header_menu
  );

  const [isOpen, setIsOpen] = useState(false);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  const { isMobile, isTablet } = useBreakpoints();
  const isVisible = useHideOnScroll(100);
  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);

  const isMobileLayout = isMobile || isTablet;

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

  if (!data?.nav_links || data.nav_links.length === 0) return null;

  const finalNavLinks = data.nav_links.map((item: any) => {
    return item.translations[currentLang] || item.translations.en;
  });

  const buyButtonText =
    data.buy_button?.translations[currentLang] ||
    data.buy_button?.translations.en ||
    "Buy";

  const handleLanguageSelect = (code: string) => {
    dispatch(setLanguage(code));
    setIsOpen(false);
  };

  const BUTTON_STYLES = isMobileLayout
    ? `${STYLES.base_Btn} text-[16px]`
    : `${STYLES.base_Btn} md:text-[clamp(7px,1vw,15px)] lg:text-[15px] font-semibold`;

  return (
    <div
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-full z-50 transition-transform duration-200 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <header className="relative bg-[rgba(37,44,62,0.6)] text-white shadow-lg py-2 md:py-px xl:py-1 z-50 font-open-sans">
        <div className="mx-auto flex items-center min-h-9 max-w-[1167.72px] px-4 justify-between gap-1">
          {/* LOGO SECTION */}
          <div className="flex items-center gap-4 shrink-0 md:ml-[39.135px] xl:ml-0">
            {isMobileLayout && (
              <BurgerButton
                isBurgerOpen={isBurgerOpen}
                onToggle={() => setIsBurgerOpen((prev) => !prev)}
                lineClass={BURGER_LINE}
              />
            )}
            <Link to="/" className="shrink-0 pl-2 md:pl-0">
              <img
                src={LOGO}
                alt="CoolPass logo"
                className="w-[93.54px] h-7.5 md:w-[85.54px] md:h-6.5 xl:w-[93.54px] xl:h-7.5"
              />
            </Link>
          </div>

          {!isMobileLayout && (
            <nav className="grow flex justify-center px-2">
              <ul className="flex flex-row items-center m-0 p-0 flex-nowrap justify-center">
                {finalNavLinks.map((linkText, index) => (
                  <Link
                    key={`${linkText}-${index}`}
                    to="/under-construction"
                    className={STYLES.navItem}
                  >
                    <li className="list-none">{linkText}</li>
                  </Link>
                ))}
              </ul>
            </nav>
          )}

          {/* BUTTONS SECTION */}
          <div className="flex items-center space-x-2 md:space-x-3 shrink-0">
            <Link
              to="/under-construction"
              className={`${BUTTON_STYLES} ${
                isBurgerOpen && "hidden"
              } bg-[#DA4B07] hover:bg-[#ef5106]`}
            >
              {buyButtonText}
            </Link>

            <div ref={dropdownWrapperRef} className="relative">
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`${BUTTON_STYLES} ${
                  isMobileLayout && !isBurgerOpen && "hidden"
                } bg-[#252c3e]/80 space-x-1 hover:bg-[#2f384f] lg:w-28.75 lg:min-w-28.75`}
              >
                <span className="hidden min-[830px]:inline leading-tight">
                  {LANGUAGES.find((l) => l.code === currentLang)?.label ||
                    "English"}
                </span>
                <span className="inline min-[830px]:hidden uppercase">
                  {currentLang}
                </span>
                <svg
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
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

              {isOpen && (
                <div className="absolute right-0 mt-2 w-full min-w-28.75 bg-[#252c3e] text-white rounded shadow-2xl py-1 z-50 border border-[#252c3e]">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      className={STYLES.dropdownItem}
                      onClick={() => handleLanguageSelect(lang.code)}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMobileLayout && (
        <div
          className={`
          fixed top-0 left-0 w-full h-screen bg-[#727580] pt-18 z-40
          transform transition-all duration-500 ease-in-out text-white
          ${
            isBurgerOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0"
          }
          pointer-events-${isBurgerOpen ? "auto" : "none"}
        `}
        >
          <ul className="flex flex-col items-center py-3 font-open-sans">
            {finalNavLinks.map((linkText, index) => (
              <Link
                key={`${linkText}-mobile-${index}`}
                to="/under-construction"
                onClick={() => setIsBurgerOpen(false)}
                className="w-full text-center"
              >
                <li className="px-4 py-3 uppercase hover:bg-[#2f384f] text-[16px] font-bold list-none">
                  {linkText}
                </li>
              </Link>
            ))}
            <Link
              to="/under-construction"
              onClick={() => setIsBurgerOpen(false)}
              className={`${BUTTON_STYLES} bg-[#DA4B07] hover:bg-[#ef5106] mt-4 w-64.5 text-[16px] leading-5.25 font-bold`}
            >
              {buyButtonText}
            </Link>
          </ul>
        </div>
      )}
    </div>
  );
};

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
    <button
      onClick={onToggle}
      className="relative w-7 h-7 z-60"
      aria-label="Toggle menu"
    >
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

export default Header;
