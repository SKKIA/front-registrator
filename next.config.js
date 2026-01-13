/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BACK_API_SITE: process.env.NODE_ENV === 'development'
      ? 'http://localhost:8080/api/'
      : 'https://app.skkia.ru/api/',
  },
}

module.exports = nextConfig
