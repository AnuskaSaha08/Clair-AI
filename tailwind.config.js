/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#051321",
        secondary: "#006a63",
        "secondary-container": "#9cf1e7",
        "on-surface-variant": "#44474c",
        "surface-container-low": "#f7f2f2",
        background: "#FAEFD4",
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(3rem, 10vw, 6rem)', { lineHeight: '1', fontWeight: '900' }],
        'h1': ['3.5rem', { lineHeight: '1.2', fontWeight: '800' }],
        'h2': ['2.75rem', { lineHeight: '1.2', fontWeight: '800' }],
        'h3': ['1.75rem', { lineHeight: '1.4', fontWeight: '700' }],
      },
    },
  },
  plugins: [],
}
