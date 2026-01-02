import { useEffect, useRef, useState } from "react";

export function useHideOnScroll(threshold = 100) {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;

      const shouldHide = currentY > lastScrollY.current && currentY > threshold;

      setIsVisible(!shouldHide);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return isVisible;
}
