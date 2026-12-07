/**
 * copy-builds.js
 *
 * Copies compiled Vite build output into backend/public so the Express
 * server can serve both SPAs from a single deployment.
 *
 * Usage:
 *   node scripts/copy-builds.js all       → copy both frontend and admin
 *   node scripts/copy-builds.js frontend  → copy only storefront
 *   node scripts/copy-builds.js admin     → copy only admin panel
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

// ── Destination dirs inside backend ──────────────────────────────────────────
const BACKEND_PUBLIC = path.join(ROOT, 'backend', 'public');
const ADMIN_PUBLIC   = path.join(BACKEND_PUBLIC, 'admin');

// ── Source dirs (Vite output) ─────────────────────────────────────────────────
const FRONTEND_DIST  = path.join(ROOT, 'frontend', 'dist');
const ADMIN_DIST     = path.join(ROOT, 'admin', 'dist');

// ── Helpers ───────────────────────────────────────────────────────────────────
function rmDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`  🗑  Removed ${path.relative(ROOT, dir)}`);
  }
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.error(`  ❌ Source not found: ${path.relative(ROOT, src)}`);
    console.error(`     Run "npm run build" inside the relevant app first.`);
    process.exit(1);
  }
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`  ✅ Copied ${path.relative(ROOT, src)} → ${path.relative(ROOT, dest)}`);
}

// ── Tasks ─────────────────────────────────────────────────────────────────────
function copyFrontend() {
  console.log('\n📦 Copying Storefront build → backend/public/');

  // Remove old storefront files but KEEP the admin sub-folder
  if (fs.existsSync(BACKEND_PUBLIC)) {
    for (const entry of fs.readdirSync(BACKEND_PUBLIC)) {
      if (entry === 'admin') continue; // preserve admin
      fs.rmSync(path.join(BACKEND_PUBLIC, entry), { recursive: true, force: true });
    }
    console.log('  🗑  Cleared backend/public/ (kept /admin)');
  }

  copyDir(FRONTEND_DIST, BACKEND_PUBLIC);
}

function copyAdmin() {
  console.log('\n🔧 Copying Admin build → backend/public/admin/');
  rmDir(ADMIN_PUBLIC);
  copyDir(ADMIN_DIST, ADMIN_PUBLIC);
}

// ── Main ──────────────────────────────────────────────────────────────────────
const target = process.argv[2] || 'all';

if (target === 'frontend') {
  copyFrontend();
} else if (target === 'admin') {
  copyAdmin();
} else {
  // 'all' — copy storefront first (which clears public/), then admin
  copyFrontend();
  copyAdmin();
}

console.log('\n🎉 Done! Both frontends are ready inside backend/public/\n');
console.log('   Storefront → backend/public/index.html');
console.log('   Admin      → backend/public/admin/index.html');
console.log('   Start      → cd backend && node server.js\n');
