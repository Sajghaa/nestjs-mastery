const fs = require('fs/promises');
const config = require('./config');
const { checkUrl } = require('./checker');
const { logResult } = require('./logger');

async function loadUrls(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Failed to load URLs from ${filePath}: ${err.message}`);
    process.exit(1);
  }
}

async function runChecks(urls) {
  const results = await Promise.all(
    urls.map((url) => checkUrl(url, config.timeout))
  );

  for (const result of results) {
    const statusStr = result.error ? `ERROR: ${result.error}` : `status=${result.status}`;
    const entry = `${result.url} | ${statusStr} | ${result.timeMs}ms`;
    console.log(entry);
    await logResult(config.logFile, entry);
  }
}

async function main() {
  const urls = await loadUrls(config.urlsFile);
  console.log(`Monitoring ${urls.length} URLs every ${config.interval}ms`);

  await runChecks(urls);

  if (config.interval > 0) {
    setInterval(() => runChecks(urls), config.interval);
  }
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});