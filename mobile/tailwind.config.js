module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        teal: '#222222',
        'teal-dark': '#111111',
        navy: '#111111',
        mist: '#F6F6F5',
      },
    },
  },
  plugins: [],
};
