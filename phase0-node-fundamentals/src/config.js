const path = require('path');

const config = {
    urlsFile: process.env.URL_FILE || path.join(__dirname, '..', 'data', 'urls.json'),
    logFile: process.env.LOG_FILE || path.join(__dirname, '..','monitor.log'),
    interval: parseInt(process.env.INTERVAL, 10) || 5000,
    timeout: parseInt(process.env.TIMEOUT, 10) || 3000,
};

module.exports = config;