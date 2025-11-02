import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const cp = async(args) => {
    if(args.length<2) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const pathToFile = path.resolve(process.cwd(), args[0]);
        const copyFilePath = path.resolve(process.cwd(), args[1], args[0]);
        try{
            await pipeline(createReadStream(pathToFile), createWriteStream(copyFilePath));
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
}

export { cp };