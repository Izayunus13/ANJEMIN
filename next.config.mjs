/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep the Next.js badge out of demo recordings (npm run demo).
  devIndicators: process.env.ANJEMIN_DEMO ? false : undefined,
  serverExternalPackages: ['@anjemin/legacy-api', 'pg'],
  outputFileTracingExcludes: {
    '/*': ['./server/data/**/*', './server/uploads/**/*', './.env', './.env.*', './.git/**/*', './node_modules/@electric-sql/pglite/**/*'],
  },
  turbopack: { root: process.cwd() },
  outputFileTracingIncludes: {
    '/*': ['./client/index.html', './server/src/**/*.js', './server/certs/*.crt', './server/src/postgres-worker-entry.cjs', './node_modules/pg*/**/*', './node_modules/postgres-*/**/*', './node_modules/split2/**/*', './node_modules/xtend/**/*'],
  },
};

export default nextConfig;
