/**
 * Public-only build guard for the broker landing.
 * Prior releases shipped an /admin demo route. An overwrite/merge update of
 * an old Git repository can leave that obsolete route in place. Remove it
 * before Next.js discovers app routes, so no private dashboard is shipped.
 */
import { rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const obsoleteAdminRoute = resolve(process.cwd(), 'app', 'admin');
await rm(obsoleteAdminRoute, { recursive: true, force: true });
console.log('Public build: obsolete /admin route excluded.');
