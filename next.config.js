/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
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
      // Pages removed in the consulting-only rewrite. 301 so the move is explicit.
      {
        source: "/services",
        destination: "/#services",
        statusCode: 301,
      },
      {
        source: "/products",
        destination: "/",
        statusCode: 301,
      },
    ];
  },
};

module.exports = nextConfig;
