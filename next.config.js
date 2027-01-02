/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/industries",
        destination: "/who-we-work-with",
        permanent: true,
      },
      {
        source: "/rural-health",
        destination: "/government#rural-health",
        permanent: true,
      },
      {
        source: "/training",
        destination: "/",
        permanent: true,
      },
      {
        source: "/workshops",
        destination: "/",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/products",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
