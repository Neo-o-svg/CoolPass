import { useMediaQuery } from "react-responsive";

export const useBreakpoints = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 479px)" });
  const isTablet = useMediaQuery({
    query: "(min-width: 480px) and (max-width: 767px)",
  });
  const isLaptop = useMediaQuery({
    query: "(min-width: 768px) and (max-width: 1023px)",
  });
  const isDesktop = useMediaQuery({ query: "(min-width: 1024px)" });

  return {
    isMobile,
    isTablet,
    isLaptop,
    isDesktop,
  };
};
