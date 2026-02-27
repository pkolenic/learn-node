import fs from 'fs';
import fsPromise from 'fs/promises';
import path from 'path';

// readFile() - callback
const testFile = path.join('.', 'src', 'data', 'test.txt');
const newFile = path.join('.', 'src', 'data', 'new.txt');
fs.readFile(testFile, 'utf8', (err, data) => {
    if (err) {
        console.error(err);
    }
    console.log('readFile() - callback:', data);
});

// readFileSync() - Synchronous version
try {
    const data = fs.readFileSync(testFile, 'utf8');
    console.log('readFileSync(): ', data);
} catch (error) {
    console.error(error);
}

// readFile() - Promise .then()
fsPromise.readFile(testFile, 'utf8')
    .then((data) => {
        console.log('readFile() Promise .then(): ', data);
    })
    .catch((err) => {
        console.error(err);
    });

// readFile() - async/await
const readFile = async (file) => {
    try {
        const data = await fsPromise.readFile(file, 'utf8');
        console.log(`readFile() async/await:\n${data}`);
    } catch (error) {
        console.error(error);
    }
};

// writeFile()
const writeFile = async (file) => {
    try {
       await fsPromise.writeFile(file, 'Hello, I am writing to this file');
       console.log('File Written to...');
    } catch (error) {
        console.error(error);
    }
};

// appendFile()
const appendFile = async (file) => {
    try {
        await fsPromise.appendFile(file, '\nThis is appended text');
        console.log('File Appended to...');
    } catch (error) {
        console.error(error);
    }
};

await writeFile(newFile);
await appendFile(newFile);
await readFile(newFile);
