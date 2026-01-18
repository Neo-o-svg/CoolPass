"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { Link } from "react-router-dom";

interface FooterColumnProps {
  items: string[];
  children?: React.ReactNode;
}

const FooterColumn = ({ items, children }: FooterColumnProps) => (
  <div className="flex flex-col items-start  min-[1240px]:text-left">
    {children && <div className="mb-6 w-full">{children}</div>}
    <nav aria-label="Footer Navigation">
      <ul className="space-y-1">
        {items.map((text, index) => (
          <li key={`${text}-${index}`}>
            <Link
              to="/under-construction"
              className="text-[15px] font-bold tracking-tighter leading-[1.2] inline-block text-white/90 hover:text-[#da4b07] transition-all duration-300 ease-out"
            >
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </div>
);

const SubscriptionForm = ({
  placeholder,
  buttonText,
}: {
  placeholder: string;
  buttonText: string;
}) => (
  <form className="flex flex-row items-stretch w-full min-[300px]:max-w-76 md:max-w-100 min-[1240px]:max-w-none group">
    <input
      type="email"
      required
      placeholder={placeholder}
      className="h-12 grow min-w-0 bg-white px-5 text-[14px] text-[#252c3e] border border-transparent border-r-0 rounded-l-sm focus:outline-none focus:ring-1 focus:ring-[#da4b07] transition-all placeholder:text-[#252c3e]/50 min-[300px]:max-w-49 font-open-sans"
    />
    <button
      type="submit"
      className="h-12 px-7 bg-[#da4b07] text-white text-[13px] lg:text-[15px] font-semibold uppercase tracking-wide rounded-r-sm hover:bg-[#ef5106] active:scale-[0.97] transition-all duration-300 whitespace-nowrap shadow-sm min-[300px]:w-[113.48px] flex items-center justify-center"
    >
      {buttonText}
    </button>
  </form>
);

export default function Footer() {
  const { data } = useSelector((state: RootState) => state.footer);
  const { currentLang } = useSelector((state: RootState) => state.header_menu);

  if (!data || !data[currentLang as keyof typeof data]) return null;

  const { column1, column2, column3, download_section, news_section } =
    data[currentLang as keyof typeof data];

  return (
    <footer className="bg-[#252c3e] pt-6 lg:pt-10.5 w-full text-white font-open-sans selection:bg-[#da4b07]/30">
      <div className="max-w-310 px-6 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 min-[1240px]:flex min-[1240px]:flex-row justify-between items-start gap-x-6 gap-y-8 md:gap-x-12 md:gap-y-16">
          <div className="min-[1240px]:basis-41.5 shrink-0">
            <FooterColumn items={column1} />
          </div>

          <div className="min-[1240px]:basis-32.5 shrink-0">
            <FooterColumn items={column2} />
          </div>

          <div className="min-[1240px]:basis-35.75 shrink-0">
            <FooterColumn items={column3.slice(1)}>
              <Link to="/under-construction" className="block w-full">
                <div className="w-39.75 md:w-full h-12 flex items-center justify-center bg-[#DA4B07] text-white rounded-sm text-[15px] font-semibold uppercase hover:bg-[#ef5106] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 shadow-md">
                  {column3[0]}
                </div>
              </Link>
            </FooterColumn>
          </div>

          <div className="flex flex-col items-start min-[1240px]:basis-39.25 shrink-0">
            <h4 className="mb-3 text-[14px] font-medium uppercase text-white">
              {download_section.download}
            </h4>
            <p className="mb-3 text-[14px] leading-relaxed text-white text-center min-[1240px]:text-left">
              {download_section.app_title}
            </p>
            <div className="gap-2.5 flex flex-col">
              <a
                href="https://apps.apple.com/us/app/prague-cool-pass/id1378275600"
                className="block hover:brightness-125 transition-all duration-300 transform hover:scale-[1.03]"
              >
                <img
                  src="/images/decorative/white_app_store.svg"
                  alt="App Store"
                  className="w-39.25 h-auto object-contain"
                />
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.bookletia.coolpassprague"
                className="block hover:brightness-125 transition-all duration-300 transform hover:scale-[1.03]"
              >
                <img
                  src="/images/decorative/white_google_play.svg"
                  alt="Google Play"
                  className="w-39.25 h-auto object-contain"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start w-full min-[1240px]:basis-87 shrink-0 lg:ml-auto">
            <h4 className="mb-3 text-[14px] font-medium uppercase text-white">
              {news_section.title}
            </h4>

            <SubscriptionForm
              placeholder={news_section.email_placeholder}
              buttonText={news_section.subscribe}
            />

            <div className="mt-5.5 md:mt-3.5 max-w-73.5 md:max-w-none md:w-full">
              <div className="mb-7.75 md:mb-12 space-y-1.5">
                <p className="text-[19px]  md:text-[23px] font-bold leading-none tracking-tight text-left mb-4">
                  {news_section.copyright.coolpass}
                </p>
                <p className="text-[19px] md:text-[23px] font-bold leading-none tracking-tight text-white text-left">
                  {news_section.copyright.prague_card}
                </p>
              </div>

              <p className="text-[12px] text-white leading-relaxed text-left mb-10">
                {news_section.copyright.rights}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
