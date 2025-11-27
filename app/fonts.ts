import {
    Inter,
    Space_Grotesk,
    Manrope,
    Sora,
    Plus_Jakarta_Sans,
    DM_Sans,
    DM_Serif_Display,
    IBM_Plex_Sans,
    IBM_Plex_Mono,
    Merriweather,
} from "next/font/google";

// Type A
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
});
export const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
});
export const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
export const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-plus-jakarta-sans",
});

// Type B
export const dmSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans",
});
export const dmSerifDisplay = DM_Serif_Display({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-dm-serif-display",
});
export const ibmPlexSans = IBM_Plex_Sans({
    weight: ["400", "500", "700"],
    subsets: ["latin"],
    variable: "--font-ibm-plex-sans",
});
export const ibmPlexMono = IBM_Plex_Mono({
    weight: ["400", "500"],
    subsets: ["latin"],
    variable: "--font-ibm-plex-mono",
});
export const merriweather = Merriweather({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-merriweather",
});

export const allFonts = [
    inter,
    spaceGrotesk,
    manrope,
    sora,
    plusJakartaSans,
    dmSans,
    dmSerifDisplay,
    ibmPlexSans,
    ibmPlexMono,
    merriweather,
];

export const fontOptions = {
    heading: [
        { name: "Inter", value: "var(--font-inter)" },
        { name: "Space Grotesk", value: "var(--font-space-grotesk)" },
        { name: "Manrope", value: "var(--font-manrope)" },
        { name: "Sora", value: "var(--font-sora)" },
        { name: "Plus Jakarta Sans", value: "var(--font-plus-jakarta-sans)" },
    ],
    body: [
        { name: "DM Sans", value: "var(--font-dm-sans)" },
        { name: "DM Serif Display", value: "var(--font-dm-serif-display)" },
        { name: "IBM Plex Sans", value: "var(--font-ibm-plex-sans)" },
        { name: "IBM Plex Mono", value: "var(--font-ibm-plex-mono)" },
        { name: "Merriweather", value: "var(--font-merriweather)" },
    ],
};
