import { HTTPError, StatusCode } from '../lib/network.js';

export default class Controller {
  url = '/';

  constructor(req, res) {
    this.req = req;
    this.res = res;
  }

  route() {
    throw new HTTPError(JSON.stringify({ error: 'Not implemented'}), StatusCode.NOT_IMPLEMENTED);
  }
}
