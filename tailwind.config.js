/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hansai: {
          navy: '#09264D',
          'navy-dark': '#061B38',
          blue: '#164B82',
          red: '#ED1C24',
          'red-dark': '#C8141B',
          gray: '#F5F7FA',
          text: '#202B3C',
          muted: '#526075',
          border: '#DDE3EC',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'editorial': '0 10px 30px -10px rgba(9, 38, 77, 0.08)',
        'editorial-lg': '0 20px 50px -12px rgba(9, 38, 77, 0.14)',
      },
    },
  },
  plugins: [],
}
