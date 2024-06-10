// eslint-disable-next-line unicorn/prefer-module
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    ...(import.meta.env.NODE_ENV === 'production' ? { cssnano: {} } : {}),
  },
};
