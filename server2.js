import { createServer } from 'http';
import { HTTPError, StatusCode } from './src/lib/network.js';
import {
  JSONMiddleware,
  LoggerMiddleware,
} from './src/middleware/index.js';
import UserController from './src/controllers/userController.js';

const PORT = process.env.PORT || 3000;

const server = createServer(async (req, res) => {
  LoggerMiddleware(req, res, async () => {
    JSONMiddleware(req, res, async () => {
      try {
        let controller;
        switch (true) {
          case /^\/api\/users/.test(req.url):
            controller = new UserController(req, res);
            return await controller.route();
          default:
            res.statusCode = StatusCode.NOT_FOUND;
            return res.end(JSON.stringify({ message: 'Route Not Found' }));
        }
      } catch (error) {
        res.statusCode = (
          error instanceof HTTPError
        ) ? error.statusCode : 500;
        res.end(error.message);
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
