// app/layout.tsx
import "./globals.css";
import type { ReactNode } from "react";
import { allFonts } from "@/app/fonts";
import { CustomizationPanel } from "@/components/CustomizationPanel";

export const metadata = {
  title: "dgrcodex · Portfolio",
  description: "Portafolio de Daniel García Rojas (dgrcodex)",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // Combine all font variables into a single string
  const fontVariables = allFonts.map((font) => font.variable).join(" ");

  return (
    <html lang="es" className={`${fontVariables} font-body`}>
      <body
        className={`bg-background text-foreground transition-colors duration-300`}
        style={{
          backgroundImage: `linear-gradient(to bottom right, var(--gradient-start), var(--gradient-end))`,
          minHeight: "100vh",
        }}
      >
        {children}
        <CustomizationPanel />
      </body>
    </html>
  );
}