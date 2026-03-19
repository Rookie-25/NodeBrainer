// "use client";
// import { useEffect } from "react";
// import { useAppStore } from "@/store/appStore";

// export function ThemeProvider({ children }: { children: React.ReactNode }) {
//   // Pull the current theme from your global state store
//   const theme = useAppStore((state) => state.theme);

//   // This effect runs whenever the 'theme' variable changes
//   useEffect(() => {
//     // Find the <html> tag and update its data-theme attribute
//     document.documentElement.setAttribute("data-theme", theme);
//   }, [theme]);

//   // Render the rest of the application
//   return <>{children}</>;
// }

"use client";
import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { themePref, bgStyle, customBgUrl } = useAppStore();

  useEffect(() => {
    // 1. Resolve System Theme
    const isDark = themePref === "system" 
      ? window.matchMedia("(prefers-color-scheme: dark)").matches 
      : themePref === "dark";
    
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");

    // 2. Apply Backgrounds
    const body = document.body;
    if (bgStyle === "custom" && customBgUrl) {
      body.style.backgroundImage = `url(${customBgUrl})`;
      body.style.backgroundSize = "cover";
      body.style.backgroundPosition = "center";
    } else if (bgStyle === "iridescent") {
      body.style.backgroundImage = "radial-gradient(circle at 50% 0%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 100% 100%, #e8366a 0%, #040c1a 50%)";
    } else if (bgStyle === "mesh") {
      body.style.backgroundImage = "radial-gradient(at 0% 0%, #1e1b4b 0, transparent 50%), radial-gradient(at 100% 100%, #701a75 0, transparent 50%)";
    } else {
      body.style.backgroundImage = "";
    }
  }, [themePref, bgStyle, customBgUrl]);

  return <>{children}</>;
}