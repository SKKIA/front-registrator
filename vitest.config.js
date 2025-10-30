// Переключаем конфигурацию на CommonJS, чтобы избежать ошибки ERR_REQUIRE_ESM в CI
// Используем dotenv для подгрузки переменных и минимальную конфигурацию для vitest
const {config} = require('dotenv');

const envParsed = config({path: '.env'}).parsed || {};

module.exports = {
  test: {
    // запускать только тесты в каталоге `tests` с указанными расширениями
    include: ['tests/**/*.{test,spec}.{js,ts,tsx}'],
    // исключаем e2e и node_modules
    exclude: [
      'e2e/**',
      'node_modules/**'
    ],
    env: {
      ...envParsed,
    },
    environment: 'jsdom',
    // отключаем глобальные таймауты, при необходимости можно настроить
    // другие опции
    testTimeout: 15000,
  },
  resolve: {
    alias: {
      '@': __dirname,
    },
  },
};
