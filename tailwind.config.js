module.exports = {
  future: {
    removeDeprecatedGapUtilities: true,
    purgeLayersByDefault: true,
  },
  purge: { enabled: true, content: [`${__dirname}/src/**/*.js`] },
  theme: {
    extend: {},
  },
  variants: {},
  plugins: [],
};
