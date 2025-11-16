/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === 'production';

// CHANGE THIS if your GitHub repo has a different name:
const repoName = 'better-legal-site';

const nextConfig = {
  output: 'export',        // static export
  distDir: 'out',          // where `next export` writes files
  basePath: isProd ? `/${repoName}` : '',
  assetPrefix: isProd ? `/${repoName}/` : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
