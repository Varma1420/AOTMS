import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const PRIVATE_IPV4_RE =
  /^(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|127\.\d{1,3}\.\d{1,3}\.\d{1,3}|169\.254\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})$/;

function validatePublicHttps(rawUrl) {
  const parsed = new URL(rawUrl.trim());
  if (parsed.protocol !== 'https:') {
    throw new Error('URL must use https://');
  }
  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host === '[::1]' ||
    host.endsWith('.local') ||
    PRIVATE_IPV4_RE.test(host) ||
    !host.includes('.')
  ) {
    throw new Error('Localhost, loopback, and private network IPs are not allowed.');
  }
  return parsed.toString().replace(/\/+$/, '');
}

async function main() {
  const input = process.argv[2] || process.env.VITE_PUBLIC_SITE_URL;
  if (!input) {
    console.error('Usage: npm run qr -- https://your-deployed-site.com');
    process.exit(1);
  }

  const targetUrl = validatePublicHttps(input);
  const outDir = path.join(process.cwd(), 'public', 'qr');
  fs.mkdirSync(outDir, { recursive: true });

  const options = {
    errorCorrectionLevel: 'H',
    margin: 2,
    color: {
      dark: '#2A1F14',
      light: '#FFFDF8',
    },
  };

  await QRCode.toFile(path.join(outDir, 'aotms-website-qr.png'), targetUrl, {
    ...options,
    width: 1200,
  });

  const svg = await QRCode.toString(targetUrl, {
    ...options,
    type: 'svg',
    width: 600,
  });
  fs.writeFileSync(path.join(outDir, 'aotms-website-qr.svg'), svg, 'utf8');

  console.log(`Generated PNG & SVG QR codes for ${targetUrl} in public/qr/`);
}

main().catch((err) => {
  console.error('QR generation failed:', err.message);
  process.exit(1);
});
