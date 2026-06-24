/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@acme/types", "@acme/api"],
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
