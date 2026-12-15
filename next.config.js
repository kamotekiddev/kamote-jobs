/** @type {import('next').NextConfig} */

const nextConfig = {
    // geist ships next/font/local calls that Next 13 must compile.
    transpilePackages: ['geist'],
    redirects: async () => [
        { source: '/', destination: '/sign-in', permanent: false },
    ],
};

module.exports = nextConfig;
