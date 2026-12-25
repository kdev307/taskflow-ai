/** @type {import('next').NextConfig} */
const nextConfig = {
  // E2E tests use their own folder so they can run next to `pnpm dev`
  distDir: process.env.NEXT_DIST_DIR || '.next',
  transpilePackages: ['@taskflow/shared'],
  output: 'standalone',
};

module.exports = nextConfig;
