import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // The widgets are meant to be framed by any site.
    return [
      { source: '/embed/:path*', headers: [{ key: 'Content-Security-Policy', value: 'frame-ancestors *' }] },
    ];
  },
  async redirects() {
    return [
      // The take-home pay reference page was merged into the salary table.
      { source: '/take-home-pay-reference', destination: '/salary-table', permanent: true },
      // Salary pages retired on 30 Nov 2026 (template pages that only changed the figures).
      ...[30000, 35000, 40000, 45000, 55000, 65000, 75000, 85000, 95000, 110000, 130000,
          140000, 160000, 180000, 200000, 250000, 300000].map(s => ({
        source: `/salary/${s}`, destination: '/salary-table', permanent: true,
      })),
    ]
  },
};

export default nextConfig;
