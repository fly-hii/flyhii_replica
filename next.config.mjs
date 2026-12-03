/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/services/reserach-innovation",
        destination: "/services/research-innovation",
        permanent: true,
      },
      {
        source: "/services/reserach-innovation/:path*",
        destination: "/services/research-innovation/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
