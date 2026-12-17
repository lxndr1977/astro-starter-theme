export default {
  plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],

  singleQuote: true,
  semi: true,
  trailingComma: 'all',
  printWidth: 100,
  tabWidth: 2,

  tailwindStylesheet: './src/styles/global.css',

  overrides: [
    {
      files: '*.astro',
      options: {
        parser: 'astro',
      },
    },
  ],
};
