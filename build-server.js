import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Ensure dist directory exists
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

console.log('🔨 Building server for production...');

try {
  esbuild.buildSync({
    entryPoints: ['server.ts'],
    outfile: path.join(distDir, 'server.cjs'),
    bundle: true,
    platform: 'node',
    target: 'node18',
    format: 'cjs',
    sourcemap: false,
    external: ['express', 'vite', 'dotenv'],
    logLevel: 'info',
  });

  console.log('✅ Server built successfully to dist/server.cjs');
} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}
