const backendApiUrl = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001/api"
).replace(/\/+$/, "");
const backendRootUrl = backendApiUrl.replace(/\/api$/i, "");

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/backend-api/:path*",
        destination: `${backendApiUrl}/:path*`,
      },
      {
        source: "/backend-uploads/:path*",
        destination: `${backendRootUrl}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
