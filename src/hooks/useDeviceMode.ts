import { useState, useEffect } from "react";

export type DeviceMode = "auto" | "mobile" | "desktop";

export function useDeviceMode() {
  const [deviceMode, setDeviceModeState] = useState<DeviceMode>(() => {
    const saved = localStorage.getItem("manifestpulse_device_mode");
    return (saved as DeviceMode) || "auto";
  });

  const [windowWidth, setWindowWidth] = useState<number>(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth;
    }
    return 1024;
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    handleResize(); // Sync immediately on mount

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const setDeviceMode = (mode: DeviceMode) => {
    setDeviceModeState(mode);
    localStorage.setItem("manifestpulse_device_mode", mode);
  };

  // Determine if mobile layout should be active
  const isMobile =
    deviceMode === "mobile"
      ? true
      : deviceMode === "desktop"
      ? false
      : windowWidth < 768; // auto mode: mobile on < 768px, desktop on >= 768px

  return {
    isMobile,
    deviceMode,
    setDeviceMode,
    windowWidth,
  };
}
