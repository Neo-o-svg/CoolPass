"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { Link } from "react-router-dom";

interface FooterColumnProps {
  items: string[];
  children?: React.ReactNode;
}

const FooterColumn = ({ items, children }: FooterColumnProps) => (
  <div className="flex flex-col items-center min-[1240px]:items-start text-center min-[1240px]:text-left">
    {children && <div className="mb-6 w-full">{children}</div>}
    <nav aria-label="Footer Navigation">
      <ul className="space-y-3">
        {items.map((text, index) => (
          <li key={`${text}-${index}`}>
            <Link
              to="/under-construction"
              className="text-[15px] font-semibold tracking-tight text-white/90 hover:text-[#da4b07] transition-all duration-300 ease-out"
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
  <form className="flex flex-row items-stretch w-full min-[300px]:max-w-75 md:max-w-100 min-[1240px]:max-w-none group">
    <input
      type="email"
      required
      placeholder={placeholder}
      className="h-12 grow min-w-0 bg-white px-5 text-[14px] text-[#252c3e] border border-transparent border-r-0 rounded-l-sm focus:outline-none focus:ring-1 focus:ring-[#da4b07] transition-all placeholder:text-[#252c3e]/50 min-[300px]:max-w-50"
    />
    <button
      type="submit"
      className="h-12 px-7 bg-[#da4b07] text-white text-[15px] font-bold uppercase tracking-wide rounded-r-sm hover:bg-[#ef5106] active:scale-[0.97] transition-all duration-300 whitespace-nowrap shadow-sm"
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
    <footer className="bg-[#252c3e] pt-20 pb-12 w-full text-white font-open-sans selection:bg-[#da4b07]/30">
      <div className="max-w-310 px-6 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 min-[1240px]:flex min-[1240px]:flex-row justify-between items-start gap-x-12 gap-y-16">
          <div className="min-[1240px]:basis-41.5 shrink-0">
            <FooterColumn items={column1} />
          </div>

          <div className="min-[1240px]:basis-32.5 shrink-0">
            <FooterColumn items={column2} />
          </div>

          <div className="min-[1240px]:basis-35.75 shrink-0">
            <FooterColumn items={column3.slice(1)}>
              <Link to="/under-construction" className="block w-full">
                <div className="w-full h-12 flex items-center justify-center bg-[#DA4B07] text-white rounded-sm text-[15px] font-bold uppercase hover:bg-[#ef5106] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 shadow-md">
                  {column3[0]}
                </div>
              </Link>
            </FooterColumn>
          </div>

          <div className="flex flex-col items-center min-[1240px]:items-start min-[1240px]:basis-39.25 shrink-0">
            <h4 className="mb-6 text-[14px] font-bold uppercase tracking-[0.15em] text-white/60">
              {download_section.download}
            </h4>
            <p className="mb-6 text-[14px] leading-relaxed text-white/80 text-center min-[1240px]:text-left">
              {download_section.app_title}
            </p>
            <div className="flex flex-row min-[1240px]:flex-col gap-4">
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

          <div className="flex flex-col items-center min-[1240px]:items-start w-full min-[1240px]:basis-87 shrink-0 lg:ml-auto">
            <h4 className="mb-6 text-[14px] font-bold uppercase tracking-[0.15em] text-white/60">
              {news_section.title}
            </h4>

            <SubscriptionForm
              placeholder={news_section.email_placeholder}
              buttonText={news_section.subscribe}
            />

            <div className="mt-12 w-full">
              <div className="mb-12 space-y-1.5">
                <p className="text-[23px] font-bold leading-none tracking-tight text-center min-[1240px]:text-left">
                  {news_section.copyright.coolpass}
                </p>
                <p className="text-[23px] font-bold leading-none tracking-tight text-white/70 text-center min-[1240px]:text-left">
                  {news_section.copyright.prague_card}
                </p>
              </div>

              <p className="text-[12px] text-white/40 leading-relaxed text-center min-[1240px]:text-left border-t border-white/10 pt-6">
                {news_section.copyright.rights}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
