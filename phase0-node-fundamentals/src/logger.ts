import fs from 'fs/promises';

export async function logResult(logFile: string, entry: string): Promise<void> {
  const line = `${new Date().toISOString()} | ${entry}\n`;
  try {
    await fs.appendFile(logFile, line, 'utf8');
  } catch (err: any) {
    console.error(`Failed to write to log file: ${err.message}`);
  }
}