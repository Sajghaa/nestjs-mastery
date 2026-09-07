import path from 'path';

interface Config {
  urlsFile: string;
  logFile: string;
  interval: number;
  timeout: number;
}

const config: Config = {
  urlsFile: process.env.URLS_FILE || path.join(__dirname, '..', 'data', 'urls.json'),
  logFile: process.env.LOG_FILE || path.join(__dirname, '..', 'monitor.log'),
  interval: parseInt(process.env.INTERVAL ?? '', 10) || 5000,
  timeout: parseInt(process.env.TIMEOUT ?? '', 10) || 3000,
};

export default config;