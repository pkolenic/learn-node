import Controller from './controller.js';
import {
  HTTPError,
  NotFoundError,
  MethodNotAllowedError,
  StatusCode,
} from '../lib/network.js';

const users = [
  {
    id: 1,
    name: 'John Doe',
  },
  {
    id: 2,
    name: 'Jane Doe',
  }, {
    id: 3,
    name: 'Jim Doe',
  },
];

const MAX_SIZE = 1024 * 1024; // 1MB

class UserController extends Controller {

  constructor (req, res) {
    super(req, res);
    this.url = req.url.slice('/api/users'.length);
  }

  // Route handler for GET /api/users
  getUsers = async () => {
    this.res.write(JSON.stringify(users));
    this.res.end();
  };

  // Route handler for GET /api/users/:id
  getUser = async (userId) => {
    const user = users.find((user) => user.id === parseInt(userId, 10));
    if (user) {
      this.res.write(JSON.stringify(user));
      this.res.end();
    } else {
      throw new NotFoundError('User Not Found');
    }
  };

  // Route handler for POST /api/users
  createUser = async () => {
      // 1) Read request body as a string using a Promise
      const body = await new Promise((resolve, reject) => {
          let data = '';

          this.req.on('data', (chunk) => {
              data += chunk.toString();
              // Optional: naive size guard to prevent overly large payloads
              if (data.length > MAX_SIZE) {
                  // Stop reading more data and reject
                  this.req.destroy();
                  reject(new HTTPError(JSON.stringify({ error: 'Payload too large' }), StatusCode.BAD_REQUEST));
              }
          });

          this.req.on('end', () => resolve(data));
          this.req.on('error', (err) => reject(err));
      });

      // 2) Parse JSON safely and handle invalid JSON
      let newUser;
      try {
          newUser = JSON.parse(body);
      } catch (err) {
          throw new HTTPError(JSON.stringify({ error: `Invalid JSON: ${err.message}` }), StatusCode.BAD_REQUEST);
      }

      // 3) Optional: validate payload shape
      if (
          typeof newUser !== 'object' ||
          newUser === null ||
          typeof newUser.id !== 'number' ||
          typeof newUser.name !== 'string'
      ) {
          throw new HTTPError(
              JSON.stringify({error: 'Invalid user payload: expected { id: number, name: string }'}),
              StatusCode.BAD_REQUEST
          );
      }

      // 4) Create and respond
      users.push(newUser);
      this.res.statusCode = StatusCode.CREATED;
      this.res.write(JSON.stringify(newUser));
      this.res.end();
  }

  route = async () => {
    switch (this.req.method) {
      case 'GET':
        switch (true) {
          case /^\/?$/.test(this.url):
            return this.getUsers();
          case /^\/[0-9]+$/.test(this.url):
            const id = this.url.split('/')[1];
            return this.getUser(id);
          default:
            throw new NotFoundError();
        }
      case 'POST':
        switch (true) {
          case /^\/?$/.test(this.url):
            return this.createUser();
          default:
            throw new NotFoundError();
        }
      default:
        throw new MethodNotAllowedError();
    }
  };
}

export default UserController;
