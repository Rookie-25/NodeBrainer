import type { Metadata } from "next";
// import "@/styles/globals.css";
// frontend/src/app/layout.tsx
import "@/styles/globals.css";
import "react-grid-layout/css/styles.css"; // Add here
import "react-resizable/css/styles.css";    // Add here
import { ThemeProvider } from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "Frammer AI — Intelligence Dashboard",
  description: "Analytics dashboard for Frammer AI video content platform",
};

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" data-theme="dark" className="dark">
//       <head>
//         <link rel="preconnect" href="https://fonts.googleapis.com" />
//         <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
//         <link
//           href="https://fonts.googleapis.com/css2?family=Sora:wght@200;300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,700;1,400&display=swap"
//           rel="stylesheet"
//         />
//       </head>
//       <body style={{ overflow: "hidden", height: "100vh", width: "100vw" }}>
//         {children}
//       </body>
//     </html>
//   );
// }
// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     // Remove data-theme="dark" from here!
//     <html lang="en" suppressHydrationWarning> 
//       <body>
//         {/* Wrap your children with the ThemeProvider */}
//         <ThemeProvider>
//           {children}
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}