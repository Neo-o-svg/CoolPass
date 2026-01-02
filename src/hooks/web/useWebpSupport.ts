import { WebpSupportContext } from "@/context/WebpSupportContext";
import { useContext } from "react";

export function useWebpSupport() {
  const context = useContext(WebpSupportContext);

  if (!context) {
    throw new Error("useWebpSupport must be used inside WebpSupportProvider");
  }

  return context;
}
