import type { Config } from "tailwindcss"

const config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#06101A", // Dark Navy
                surface: "#0B1C2C",    // Slightly Lighter Navy
                accent: "#C75B1A",     // Primary Orange
                teal: "#0E6B8C",       // Secondary Teal
            },
            fontFamily: {
                heading: ["var(--font-heading)", "sans-serif"],
                body: ["var(--font-body)", "sans-serif"],
                mono: ["var(--font-mono)", "monospace"],
            },
            animation: {
                'marquee': 'marquee 30s linear infinite',
                'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                fadeUp: {
                    '0%': { opacity: "0", transform: 'translateY(40px)' },
                    '100%': { opacity: "1", transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
} satisfies Config

export default config
