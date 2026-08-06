// Netlify serverless function wrapping the Express API
process.env.NETLIFY = '1';

import serverless from 'serverless-http';

// The Express app — esbuild bundles server.ts with all its deps
const { default: app } = await import('../../src/api/server.ts');

export const handler = serverless(app, {
  binary: ['image/*', 'application/octet-stream'],
});
