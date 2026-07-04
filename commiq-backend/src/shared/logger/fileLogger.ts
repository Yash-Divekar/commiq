import fs from 'fs';
import path from 'path';

const LOG_FILE_PATH = path.join(process.cwd(), 'campaign_logs.txt');

export const fileLogger = {
    log: (message: string) => {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;

        fs.appendFile(LOG_FILE_PATH, logEntry, (err) => {
            if (err) {
                console.error('Failed to write to log file:', err);
            }
        });
    }
};
