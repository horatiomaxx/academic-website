import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB

function profilePhotoUploadPlugin(): Plugin {
  return {
    name: 'profile-photo-upload',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__upload-profile-photo', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        const sendJson = (status: number, payload: Record<string, string>) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
        };

        const rawContentType = (req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
        const ext = ALLOWED_IMAGE_TYPES[rawContentType];
        if (!ext) {
          sendJson(400, {
            error: 'Unsupported image format. Please use JPG, PNG, WebP, GIF, or AVIF.',
          });
          return;
        }

        const chunks: Buffer[] = [];
        let totalBytes = 0;
        let aborted = false;

        req.on('data', (chunk: Buffer) => {
          if (aborted) return;
          totalBytes += chunk.length;
          if (totalBytes > MAX_UPLOAD_BYTES) {
            aborted = true;
            sendJson(413, { error: 'Image is too large (max 20 MB).' });
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        req.on('end', () => {
          if (aborted) return;
          try {
            const mediaDir = path.join(__dirname, 'public', 'media');
            fs.mkdirSync(mediaDir, { recursive: true });

            for (const entry of fs.readdirSync(mediaDir)) {
              if (/^profile\.[a-z0-9]+$/i.test(entry)) {
                fs.unlinkSync(path.join(mediaDir, entry));
              }
            }

            const filename = `profile.${ext}`;
            const targetPath = path.join(mediaDir, filename);
            fs.writeFileSync(targetPath, Buffer.concat(chunks));

            const photoUrl = `/media/${filename}`;
            const profilePath = path.join(__dirname, 'src', 'data', 'profile.ts');
            const profileSource = fs.readFileSync(profilePath, 'utf-8');
            const updatedSource = profileSource.replace(
              /photoUrl:\s*['"][^'"]*['"]/,
              `photoUrl: '${photoUrl}'`
            );
            fs.writeFileSync(profilePath, updatedSource, 'utf-8');

            sendJson(200, { photoUrl });
          } catch (err) {
            console.error('Profile photo upload failed:', err);
            sendJson(500, { error: 'Failed to save profile photo.' });
          }
        });

        req.on('error', (err) => {
          if (aborted) return;
          console.error('Profile photo upload stream error:', err);
          sendJson(500, { error: 'Upload stream failed.' });
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), profilePhotoUploadPlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
