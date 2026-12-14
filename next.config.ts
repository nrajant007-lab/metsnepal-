import type { NextConfig } from "next";
import { resolve } from 'node:path';

const nextConfig: NextConfig = {
  // Ship the same compiled styles with HTML, avoiding a blocking CSS round trip.
  experimental: { inlineCss: true },
  // Resolve metadata/route validity before HTTP headers are committed.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  async redirects() {
    return [
      { source:'/brands/airsep-/-caire',destination:'/brands/airsep-caire',permanent:true },
      { source:'/products/oxygen-concentrators',destination:'/categories/oxygen-respiratory-care',permanent:true },
    ];
  },
  async headers() {
    return [
      {source:'/images/optimized/:path*',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},
      {source:'/fonts/:path*',headers:[{key:'Cache-Control',value:'public, max-age=604800, stale-while-revalidate=86400'}]},
    ];
  },
  webpack(config, { webpack }) {
    config.plugins.push(new webpack.NormalModuleReplacementPlugin(
      /^cloudflare:workers$/,
      resolve(process.cwd(), 'lib/runtime-env.vercel.ts'),
    ));
    return config;
  },
};

export default nextConfig;
