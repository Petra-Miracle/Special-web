import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["Montserrat", "Poppins", "sans-serif"],
                cursive: ["Pacifico", "cursive"],
                serif: ["Playfair Display", "Dancing Script", "serif"],
            },
        },
    },
    darkMode: "class",
    plugins: [heroui()],
}
