import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';
import { HTTPError } from './src/lib/network.js';

const PORT = process.env.PORT;

// GET current path
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log({ file: __filename, dir:__dirname });

const server = http.createServer(async (req, res) => {
  // res.setHeader('Content-Type', 'text/html');
  // res.statusCode = 404;
  // res.writeHead(500, {'Content-Type': 'application/json'});
  // res.end(JSON.stringify({ message: 'Server Error' }));
  let status = 200;
  let contentType = 'text/html';
  let content = '';

  try {
    // Check if GET Request
    if (req.method === 'GET') {
      let filePath;
      if (req.url === '/') {
        filePath = path.join(__dirname, 'public', 'index.html');
      } else if (req.url === '/about') {
        filePath = path.join(__dirname, 'public', 'about.html');
      } else {
        status = 404;
        filePath = path.join(__dirname, 'public', '404.html');
      }
      content = await fs.readFile(filePath, 'utf8');
    } else {
      throw new HTTPError('Method not allowed', 500);
    }
  } catch (error) {
    if (error instanceof HTTPError) {
     status = error.statusCode;
    } else {
      status = 500;
    }
    content = error.message;
    contentType = 'text/plain';
  }
  res.writeHead(status, { 'Content-Type': contentType });
  res.end(content);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
