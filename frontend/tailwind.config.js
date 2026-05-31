// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['"DM Sans"', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      colors: {
        gold: {
          light: '#e8c97a',
          DEFAULT: '#c9a84c',
          dark:  '#9a7535',
        },
        charcoal: {
          DEFAULT: '#1a1a2e',
          2: '#16213e',
        },
        cream: {
          DEFAULT: '#faf9f6',
          2: '#f0ede8',
        },
      },
      borderRadius: {
        xl:  '14px',
        '2xl': '22px',
        '3xl': '32px',
      },
      boxShadow: {
        soft: '0 2px 12px rgba(0,0,0,0.06)',
        card: '0 8px 32px rgba(0,0,0,0.10)',
        gold: '0 4px 14px rgba(201,168,76,0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
    },
  },
  plugins: [],
}