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
    "hover:text-gray-300 cursor-pointer transition-colors list-none uppercase shrink text-[clamp(10px,1.0vw,16px)] px-1 lg:px-2 break-words leading-tight text-center",
  base_Btn:
    "rounded-sm uppercase flex items-center justify-center tracking-wide transition-colors truncate w-auto px-4 py-2 lg:px-4 lg:py-2",
  dropdownItem:
    "block w-full text-left px-3 py-1.5 hover:bg-[#3a4463] transition-colors uppercase text-[11px]",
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

  const LOGO_SIZE = isMobileLayout ? "h-[25px] w-[78px]" : "h-5 lg:h-7 w-auto";
  const BUTTON_STYLES = isMobileLayout
    ? `${STYLES.base_Btn} h-[35px] text-[16px]`
    : `${STYLES.base_Btn} text-[clamp(7px,1vw,15px)] font-semibold`;

  return (
    <div
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-full z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <header className="relative bg-[#252c3e]/60 text-white shadow-lg py-3 z-50 font-open-sans">
        <div className="mx-auto px-3 flex items-center gap-[clamp(10px,4vw,30px)] h-9 max-w-400">
          <div className="flex items-center gap-6 shrink-0">
            {isMobileLayout && (
              <BurgerButton
                isBurgerOpen={isBurgerOpen}
                onToggle={() => setIsBurgerOpen((prev) => !prev)}
                lineClass={BURGER_LINE}
              />
            )}
            <Link to="/">
              <img src={LOGO} alt="CoolPass logo" className={LOGO_SIZE} />
            </Link>
          </div>

          {!isMobileLayout && (
            <nav className="hidden md:block flex-1">
              <ul className="flex items-center justify-center space-x-1 lg:space-x-3 xl:space-x-4 m-0 p-0">
                {finalNavLinks.map((linkText, index) => (
                  <Link
                    key={`${linkText}-${index}`}
                    to="/under-construction"
                    className={STYLES.navItem}
                  >
                    <li>{linkText}</li>
                  </Link>
                ))}
              </ul>
            </nav>
          )}

          <div
            className={`flex items-center space-x-4 ${
              isMobileLayout ? "ml-auto" : ""
            }`}
          >
            <Link
              to="/under-construction"
              className={`${BUTTON_STYLES} ${
                isBurgerOpen && "hidden"
              } bg-[#DA4B07] hover:bg-[#ef5106] max-w-45.25 font-semibold whitespace-normal wrap-break-word flex justify-center text-center `}
            >
              {buyButtonText}
            </Link>

            <div ref={dropdownWrapperRef} className="relative">
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`${BUTTON_STYLES} ${
                  isMobileLayout && !isBurgerOpen && "hidden"
                } bg-[#252c3e]/80 space-x-2 hover:bg-[#2f384f] w-35.25`}
              >
                <span className="hidden min-[830px]:inline">
                  {LANGUAGES.find((l) => l.code === currentLang)?.label ||
                    "English"}
                </span>
                <span className="inline min-[830px]:hidden uppercase">
                  {currentLang}
                </span>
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

              {isOpen && (
                <div className="absolute right-0 mt-2 w-full bg-[#252c3e] text-white rounded shadow-2xl py-1 z-50 border border-[#252c3e]">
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
