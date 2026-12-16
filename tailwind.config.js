export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#E8DCCB',
          light: '#F5F1EB',
          border: '#DED5CA',
          accent: '#BFA990',
        },
        charcoal: {
          DEFAULT: '#252525',
          muted: '#77716B',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
