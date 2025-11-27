"use client";

import { useEffect, useState } from "react";
import { fontOptions } from "@/app/fonts";

const palettes = [
    { name: "Palette 1", value: "palette-1" },
    { name: "Palette 2", value: "palette-2" },
    { name: "Palette 3", value: "palette-3" },
    { name: "Palette 4", value: "palette-4" },
    { name: "Palette 5", value: "palette-5" },
];

export function CustomizationPanel() {
    const [mounted, setMounted] = useState(false);
    const [theme, setTheme] = useState("palette-1");
    const [headingFont, setHeadingFont] = useState(fontOptions.heading[0].value);
    const [bodyFont, setBodyFont] = useState(fontOptions.body[0].value);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const savedTheme = localStorage.getItem("theme") || "palette-1";
        const savedHeading = localStorage.getItem("headingFont") || fontOptions.heading[0].value;
        const savedBody = localStorage.getItem("bodyFont") || fontOptions.body[0].value;

        setTheme(savedTheme);
        setHeadingFont(savedHeading);
        setBodyFont(savedBody);

        document.documentElement.setAttribute("data-theme", savedTheme);
        document.documentElement.style.setProperty("--font-heading-dynamic", savedHeading);
        document.documentElement.style.setProperty("--font-body-dynamic", savedBody);
    }, []);

    const handleThemeChange = (newTheme: string) => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    const handleHeadingChange = (newFont: string) => {
        setHeadingFont(newFont);
        localStorage.setItem("headingFont", newFont);
        document.documentElement.style.setProperty("--font-heading-dynamic", newFont);
    };

    const handleBodyChange = (newFont: string) => {
        setBodyFont(newFont);
        localStorage.setItem("bodyFont", newFont);
        document.documentElement.style.setProperty("--font-body-dynamic", newFont);
    };

    if (!mounted) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-primary text-white p-3 rounded-full shadow-lg mb-2 hover:opacity-90 transition-opacity"
            >
                🎨
            </button>

            {isOpen && (
                <div className="bg-card-background/90 backdrop-blur-md p-4 rounded-lg shadow-xl border border-card-border w-64 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-foreground/70 uppercase mb-1">Color Palette</label>
                        <select
                            value={theme}
                            onChange={(e) => handleThemeChange(e.target.value)}
                            className="w-full bg-transparent border border-card-border rounded px-2 py-1 text-sm text-foreground"
                        >
                            {palettes.map((t) => (
                                <option key={t.value} value={t.value}>
                                    {t.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-foreground/70 uppercase mb-1">Heading Font (Type A)</label>
                        <select
                            value={headingFont}
                            onChange={(e) => handleHeadingChange(e.target.value)}
                            className="w-full bg-transparent border border-card-border rounded px-2 py-1 text-sm text-foreground"
                        >
                            {fontOptions.heading.map((f) => (
                                <option key={f.name} value={f.value}>
                                    {f.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-foreground/70 uppercase mb-1">Body Font (Type B)</label>
                        <select
                            value={bodyFont}
                            onChange={(e) => handleBodyChange(e.target.value)}
                            className="w-full bg-transparent border border-card-border rounded px-2 py-1 text-sm text-foreground"
                        >
                            {fontOptions.body.map((f) => (
                                <option key={f.name} value={f.value}>
                                    {f.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
}
