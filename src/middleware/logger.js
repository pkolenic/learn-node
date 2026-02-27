import fs from 'fs/promises';
import path from 'path';

// GET current path
const __processDir = process.cwd();

// Create an absolute path: <project-root>/logs/log.txt
const logDir = path.join(__processDir, 'logs');
const logFile = path.join(logDir, 'log.txt');

const appendLog = async (message) => {
    try {
        // Make sure the logs directory exists
        await fs.mkdir(logDir, { recursive: true });

        // Append the message to the log file
        const timestamp = new Date().toISOString();
        await fs.appendFile(logFile, `${timestamp}: ${message}\n`, 'utf8');
    } catch (error) {
        console.error('Error writing to log file:', error);
    }
}

const loggerMiddleware = (req, res, next) => {
    appendLog(`${req.method} ${req.url}`).then(() => {
        console.log(`${req.method} ${req.url}`);
    });
    next();
}
export default loggerMiddleware;
