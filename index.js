import { getPosts, getPostsLength } from './src/controllers/postController.js';
import { generateRandomNumber, celciusToFahrenheit } from './src/lib/utils.js';

console.log(getPosts());
console.log(`Posts Length: ${getPostsLength()}`);
console.log(`Random Number: ${generateRandomNumber()}`);
console.log(`Celicus To Fahrenheit: ${celciusToFahrenheit(0)}`);
