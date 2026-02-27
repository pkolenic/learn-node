export const StatusCode = {
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  SUCCESS: 200,
  CREATED: 201,
  ERROR: 500,
  NOT_IMPLEMENTED: 501,
}

export class HTTPError extends Error {
  constructor (message, statusCode) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode || 500;

    // Capture the stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends HTTPError {
  constructor (message) {
    super(JSON.stringify({ message: message || 'Route Not Found'}), StatusCode.NOT_FOUND);
  }
}

export class MethodNotAllowedError extends HTTPError {
  constructor () {
    super(JSON.stringify({ error: 'Method not allowed'}), StatusCode.METHOD_NOT_ALLOWED);
  }
}
