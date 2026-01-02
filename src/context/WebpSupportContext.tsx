import { createContext, useEffect, useState } from "react";
import { supportsWebP } from "@/utils/supportsWebp";

type WebpContextType = {
  isWebpSupported: boolean;
  isLoaded: boolean;
};

export const WebpSupportContext = createContext<WebpContextType | null>(null);


export function WebpSupportProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isWebpSupported, setIsWebpSupported] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    supportsWebP().then((supported) => {
      setIsWebpSupported(supported);
      setIsLoaded(true);
    });
  }, []);

  return (
    <WebpSupportContext.Provider
      value={{ isWebpSupported, isLoaded }}
    >
      {children}
    </WebpSupportContext.Provider>
  );
}
