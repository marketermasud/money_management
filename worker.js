/* Cloudflare Worker for the Money Manager copy at money-management.masud-ppcconsultant.workers.dev.
   Runs only for /api/* (the AI assistant). Every other request is served as a plain static file.
   ai-worker.js is the same file as in the ppcadsmymasud repository: keep the two identical. */
import { handleAi } from './ai-worker.js';

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname.replace(/\/+$/, '');
    if (path === '/api/ai') return handleAi(request, env);
    return env.ASSETS.fetch(request);
  }
};
