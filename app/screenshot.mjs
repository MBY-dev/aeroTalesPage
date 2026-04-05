import puppeteer from 'puppeteer';
import { createServer } from 'http';
import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const distDir = join(__dirname, 'dist');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
};

const server = createServer((req, res) => {
  let filePath = join(distDir, req.url === '/' ? 'index.html' : req.url);

  // Try public assets folder for /assets/ paths
  if (req.url.startsWith('/assets/')) {
    const publicPath = join(__dirname, 'public', req.url);
    if (existsSync(publicPath)) {
      filePath = publicPath;
    }
  }

  if (!existsSync(filePath)) {
    // SPA fallback
    filePath = join(distDir, 'index.html');
  }

  const ext = extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const content = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(3456, async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3456', { waitUntil: 'networkidle0', timeout: 15000 });

  // Wait for fonts and animations
  await new Promise(r => setTimeout(r, 2000));

  // Full page screenshot
  await page.screenshot({
    path: join(__dirname, '..', 'screenshot.png'),
    fullPage: true
  });

  console.log('Screenshot saved to screenshot.png');

  await browser.close();
  server.close();
});
