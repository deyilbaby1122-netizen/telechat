import type {IncomingMessage, ServerResponse} from 'http';
import {createTeleChatApp} from '../server/app.js';

let cachedApp: ReturnType<typeof createTeleChatApp> | null = null;

export default function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (!cachedApp) {
      cachedApp = createTeleChatApp();
    }
    return cachedApp(req as never, res as never);
  } catch (err) {
    console.error('Vercel handler error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error:
          err instanceof Error
            ? err.message
            : 'TeleChat API server failed to initialize.',
      }),
    );
  }
}
