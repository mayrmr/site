import defaultConfig from '../prettier.config.mjs'

/** @type {import("prettier").Config} */

const config = {
  plugins: [
    '@trivago/prettier-plugin-sort-imports',
    'prettier-plugin-css-order',
  ],
  importOrder: [
    '@/util|@/graphql',
    '@/components',
    '@/assets|@/icons',
    '.scss|./images',
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  ...defaultConfig,
}

export default config
