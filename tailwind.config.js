/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
        "node_modules/preline/preline.js", // ✅ very important for Preline
    ],
    theme: {
        extend: {},
    },
    plugins: [
        // require('preline/plugin'), // ✅ add Preline plugin
    ],
}