/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{ts,js,html}',
    './src/**/*.stories.{ts,js,html}',
    './.storybook/**/*.{ts,js,html}'
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['nord', 'business', 'cupcake' ],
  },
  safelist: [
    'btn'
  ],
};