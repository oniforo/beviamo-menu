/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'cdn.shopify.com'
            },
            {
                protocol: 'https',
                hostname: 'sandbox.melhorenvio.com.br'
            }
        ]
    }
}

module.exports = nextConfig
