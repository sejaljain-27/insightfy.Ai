/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0A0A0B",
                surface: "#121214",
                primary: "#8b5cf6", // Violet
                secondary: "#ec4899", // Pink
                accent: "#3b82f6", // Blue
                glass: "rgba(255, 255, 255, 0.05)",
                "glass-hover": "rgba(255, 255, 255, 0.1)",
                "glass-border": "rgba(255, 255, 255, 0.1)",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
