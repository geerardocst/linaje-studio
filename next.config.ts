/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async headers() {
    if (process.env.NODE_ENV === "development") {
      return [];
    }
    return [
      {
        // ...el resto de tu configuración
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `
  default-src 'self';
  script-src 'self' 'unsafe-inline'  https://upload.uploadcare.com https://*.uploadcare.com https://*.ucarecdn.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data:  https://*.ucarecdn.com https://*.uploadcare.com https://*.ucarecd.net;
  font-src 'self';
  connect-src 'self'  https://upload.uploadcare.com https://*.uploadcare.com https://*.ucarecdn.com;
`.replace(/\s+/g, ' ').trim(),
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;