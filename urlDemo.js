import url from 'url';

const urlString = 'https://www.google.com/search?q=hello+world';

// URL Object
const urlObj = new URL(urlString);

console.log(urlObj);

// format()
console.log(url.format(urlObj));

// import.meta.url - current file's URL'
console.log(import.meta.url);

// fileURLToPath() - converts a file URL to a file system path
console.log(url.fileURLToPath(import.meta.url));

// Search Params
console.log(urlObj.search);

const params = new URLSearchParams(urlObj.search);
console.log(params.get('q'));
params.append('limit', '5');
params.delete('q');
console.log(params);
