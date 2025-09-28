import fs from 'fs/promises';
import path from 'path';

export async function GET() {
  const root = process.cwd();
  const candidates = ['mlauncher-bata.zip', 'mlauncher-bata'];

  for (const name of candidates) {
    const p = path.join(root, name);
    try {
      const data = await fs.readFile(p);
      const u8 = new Uint8Array(data);
      const headers = new Headers();
      headers.set('Content-Type', 'application/octet-stream');
      headers.set('Content-Disposition', `attachment; filename="${name}"`);
      return new Response(u8, { status: 200, headers });
    } catch (err) {
      // file not found, continue
    }
  }

  return new Response('Installer not found on server', { status: 404 });
}
