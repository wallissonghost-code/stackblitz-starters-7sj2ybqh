/** @type {import('next').NextConfig} */
const nextConfig = {
  swcMinify: false, // Desliga o minificador pesado
    reactStrictMode: true,
      eslint: {
          ignoreDuringBuilds: true, // Ignora avisos chatos
            },
            }
            
            module.exports = nextConfig
             */