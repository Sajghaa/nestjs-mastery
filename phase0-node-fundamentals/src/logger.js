const fs = require('fs/promises');

async function logResult(logFile, entry){

    const line = `${new Date().toISOString()} | ${entry}\n`;

    try {
        await fs.appendFile(logFile, line, 'utf-8');
    } catch (err){
        console.error(` Failed to write to log File: ${err.message}`);
    }
}

module.exports = { logResult };