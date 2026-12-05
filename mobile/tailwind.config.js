module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        teal: '#0E7490',
        'teal-dark': '#075866',
        navy: '#111827',
        mist: '#F5F7FA',
      },
    },
  },
  plugins: [],
};
