/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                teal: {
                    DEFAULT: '#00D1A0',
                    500: '#00D1A0'
                },
                violet: {
                    DEFAULT: '#8A2EFF',
                    500: '#8A2EFF'
                },
                dark: {
                    DEFAULT: '#111217',
                    muted: '#F4F6F8'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
