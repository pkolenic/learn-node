import os from 'os';

// userInfo
console.log(os.userInfo());

// totalmem()
console.log(`${(os.totalmem() / ( 1024 * 1024)).toFixed(1)}MB`);

// freemem()
console.log(`${(os.freemem() / ( 1024 * 1024)).toFixed(1)}MB`);

// cpus()
console.log(os.cpus());
