import http from 'http';
import https from 'https';
import { URL } from 'url';

interface CheckResult {
  url: string;
  status: number | string;
  timeMs: number;
  error?: string;
}

export function checkUrl(urlString: string, timeout: number): Promise<CheckResult> {
  return new Promise((resolve) => {
    const start = Date.now();
    let lib: typeof http | typeof https;

    try {
      const parsedUrl = new URL(urlString);
      lib = parsedUrl.protocol === 'https:' ? https : http;
    } catch (err: any) {
      resolve({ url: urlString, status: 'INVALID_URL', error: err.message, timeMs: 0 });
      return;
    }

    const req = lib.get(urlString, { timeout }, (res) => {
      const timeMs = Date.now() - start;
      res.resume();
      resolve({ url: urlString, status: res.statusCode ?? 0, timeMs });
    });

    req.on('timeout', () => {
      req.destroy(new Error('Request timed out'));
    });

    req.on('error', (err) => {
      resolve({ url: urlString, status: 'ERROR', error: err.message, timeMs: Date.now() - start });
    });
  });
}