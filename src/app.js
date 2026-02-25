import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { rateLimiter } from 'hono-rate-limiter';
import { serveStatic } from 'hono/bun';
import hiAnimeRoutes from './routes/routes.js';
import { AppError } from './utils/errors.js';
import { fail } from './utils/response.js';
import { logger } from 'hono/logger';
import config from './config/config.js';

const app = new Hono();
const origins = config.origin.includes(',')
  ? config.origin.split(',').map(o => o.trim())
  : (config.origin === '*' ? '*' : [config.origin]);

app.use(
  '*',
  cors({
    origin: origins,
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Range', 'Accept', 'Accept-Encoding'],
    exposeHeaders: ['Content-Length', 'X-Request-Id', 'Content-Range', 'Accept-Ranges', 'Cache-Control'],
    maxAge: 600,
    credentials: true,
  })
);

if (config.rateLimit.enabled && !config.isCloudflare) {
  app.use(
    '*',
    rateLimiter(
      {
        windowMs: config.rateLimit.windowMs,
        limit: config.rateLimit.limit,
        standardHeaders: 'draft-6',
        keyGenerator: (c) => {
          const cfConnectingIp = c.req.header('cf-connecting-ip');
          const realIp = c.req.header('x-real-ip');
          const forwarded = c.req.header('x-forwarded-for');

          return cfConnectingIp || realIp || forwarded?.split(',')[0].trim() || 'unknown';
        },
        skip: (c) => {
          const path = c.req.path;
          return path.includes('/proxy') || path.includes('/embed');
        },
      }
    )
  );
}

if (!config.isProduction || config.enableLogging) {
  app.use('/api/v1/*', logger());
}

// API routes
app.route('/api/v1', hiAnimeRoutes);
app.onError((err, c) => {
  if (err instanceof AppError) {
    return fail(c, err.message, err.statusCode, err.details);
  }

  console.error('Unexpected Error:', err.message);
  if (!config.isProduction) {
    console.error('Stack:', err.stack);
  }

  return fail(c, 'Internal server error', 500);
});

app.notFound((c) => {
  return fail(c, 'Route not found', 404);
});

export default app;