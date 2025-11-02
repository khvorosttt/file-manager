import readline from 'readline';
import os from 'node:os';
import { currentDir, up, cd, ls, mkdir } from './dir/dir.js';
import { cat } from './fs/read.js';
import { add } from './fs/create.js';
import { rn } from './fs/rename.js';
import { cp } from './fs/copy.js';
import { mv } from './fs/move.js';
import { rm } from './fs/remove.js';
import {calculateHash} from './hash/calculateHash.js';
import { osInfo } from './os/os.js';
import { compress, decompress } from './compress/compress.js';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from './consts/error_consts.js';

let username;
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
});

const greating = () => {
    const args = process.argv.slice(2);
    const userString = args.find(item => item.startsWith('--username'));
    const usernameValue = userString.slice(userString.indexOf('=')+1);
    username = usernameValue;
    console.log(`Welcome to the File Manager, ${username}!`);
    process.chdir(os.homedir());
    rl.prompt();
}

greating();

rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${username}, goodbye!`)
});

rl.on('line', async(data) => {
    try{
        const [operation, ...args] = data.split(' ');
        switch(operation) {
            case '.exit': rl.close(); return;
            case 'up': up(); break;
            case 'cd': await cd(args); break;
            case 'ls': await ls(); break;
            case 'cat': await cat(args); break;
            case 'add': await add(args); break;
            case 'mkdir': await mkdir(args); break;
            case 'rn': await rn(args); break;
            case 'cp': await cp(args); break;
            case 'mv': await mv(args); break;
            case 'rm': await rm(args); break;
            case 'os': osInfo(args); break;
            case 'hash': await calculateHash(args); break;
            case 'compress': await compress(args); break;
            case 'decompress': await decompress(args); break;
            default: console.error(INVALID_INPUT_MSG);
        }
    } catch(err) {
        console.log(err);
        console.error(OPERATION_FAILED_MSG);
    } finally {
        currentDir();
        if (!rl.closed) {
            rl.prompt();
        }
    }
});