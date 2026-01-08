"use client";

import type { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const UnderConstruction = () => {
  const { currentLang } = useSelector((state: RootState) => state.header_menu);
  const { data } = useSelector((state: RootState) => state.under_construction);

  const translated_data = data[currentLang as keyof typeof data] || data["en"];

  if (!translated_data) {
    return <div className="min-h-screen bg-[#1a1a1a]" />;
  }

  const comingSoonText = translated_data.comingSoon || "Coming Soon";
  const comingSoonWords = comingSoonText.split(" ");

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-sans bg-[#1a1a1a]">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage:
            "url('/images/optimized/hero-carousel-2-desktop.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
      </div>

      <div className="relative z-20 w-full max-w-4xl px-6 text-center text-white">
        <div className="mb-6 inline-block bg-[#da4b07] px-6 py-2 rounded-md text-sm font-bold uppercase tracking-widest">
          {translated_data.websiteStatus}
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase mb-6 leading-tight drop-shadow-2xl">
          {comingSoonWords[0]}
          <span className="text-[#da4b07]"> {`${comingSoonWords[1]}`}</span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-200 mb-12 max-w-2xl mx-auto font-medium">
          {translated_data.description}
        </p>

        <Link
          to="/"
          className="inline-block bg-white text-black hover:bg-[#da4b07] hover:text-white px-10 py-4 rounded-md font-bold uppercase transition-all active:scale-95 shadow-lg"
        >
          {translated_data.backToHome}
        </Link>
      </div>
    </div>
  );
};

export default UnderConstruction;
