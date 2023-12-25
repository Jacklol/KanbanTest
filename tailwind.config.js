/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: 'rgba(var(--color-black), <alpha-value>)',
      white: 'rgba(var(--color-white), <alpha-value>)',
      gray: 'rgba(var(--color-gray), <alpha-value>)',
      primary: 'rgba(var(--color-primary), <alpha-value>)',
      secondary: 'rgba(var(--color-secondary), <alpha-value>)',
      dark: 'rgba(var(--color-dark), <alpha-value>)',
      error: 'rgba(var(--color-error), <alpha-value>)',
    },
  },
  corePlugins: {
    container: false,
  },
};
