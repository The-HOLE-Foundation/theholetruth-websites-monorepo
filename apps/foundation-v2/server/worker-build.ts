import { createServer } from "./index";
import serverless from "serverless-http";
import { getAssetFromKV } from "@cloudflare/kv-asset-handler";

const app = createServer();
const handler = serverless(app);

// Cloudflare Workers fetch event handler
export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
    // Load secrets from Cloudflare Secrets Store into process.env
    // This makes them available to the Express app transparently
    if (env.SECRETS) {
      try {
        const secrets = ["DATABASE_URL", "TURNSTILE_SECRET_KEY", "AUTH0_DOMAIN", "AUTH0_CLIENT_ID", "AUTH0_AUDIENCE", "AUTH0_CLIENT_SECRET"];
        for (const secret of secrets) {
          const value = await env.SECRETS.get(secret);
          if (value) {
            process.env[secret] = value;
          }
        }
      } catch (e) {
        console.error("Failed to load secrets from Secrets Store:", e);
      }
    }

    const url = new URL(request.url);

    // Handle API routes with Express
    if (url.pathname.startsWith("/api/")) {
      return handler(request, env, ctx);
    }

    // Serve static assets from Workers Sites
    try {
      return await getAssetFromKV(
        {
          request,
          waitUntil: ctx.waitUntil.bind(ctx),
        },
        {
          ASSET_NAMESPACE: env.__STATIC_CONTENT,
          ASSET_MANIFEST: env.__STATIC_CONTENT_MANIFEST,
        }
      );
    } catch (e) {
      // If asset not found, try serving index.html for client-side routing
      try {
        const indexRequest = new Request(`${url.origin}/index.html`, request);
        return await getAssetFromKV(
          {
            request: indexRequest,
            waitUntil: ctx.waitUntil.bind(ctx),
          },
          {
            ASSET_NAMESPACE: env.__STATIC_CONTENT,
            ASSET_MANIFEST: env.__STATIC_CONTENT_MANIFEST,
          }
        );
      } catch (e2) {
        return new Response("Not Found", { status: 404 });
      }
    }
  },
};
