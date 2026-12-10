import type { IncomingMessage, ServerResponse } from 'node:http';
import { app } from '../server/app.ts';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url && req.url.startsWith('/api/uploads/')) {
    req.url = req.url.replace(/^\/api\/uploads\//, '/uploads/');
  }
  return app(req as Parameters<typeof app>[0], res as Parameters<typeof app>[1]);
}
