const http = require('http');
const https = require('https');
const { URL } = require('url');

function checkUrl(urlString, timeout) {
  return new Promise((resolve) => {
    const start = Date.now();
    let lib;

    try {
      const parsedUrl = new URL(urlString);
      lib = parsedUrl.protocol === 'https:' ? https : http;
    } catch (err) {
      resolve({ url: urlString, status: 'INVALID_URL', error: err.message, timeMs: 0 });
      return;
    }

    const req = lib.get(urlString, { timeout }, (res) => {
      const timeMs = Date.now() - start;
      res.resume(); 
      resolve({ url: urlString, status: res.statusCode, timeMs });
    });

    req.on('timeout', () => {
      req.destroy(new Error('Request timed out'));
    });

    req.on('error', (err) => {
      resolve({ url: urlString, status: 'ERROR', error: err.message, timeMs: Date.now() - start });
    });
  });
}

module.exports = { checkUrl };