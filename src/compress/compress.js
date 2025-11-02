import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { createBrotliCompress, createBrotliDecompress } from 'node:zlib';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const compress = async (args) => {
     if(args.length<2) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const pathToFile=path.resolve(process.cwd(), args[0]);
        const pathToDestination=path.resolve(process.cwd(), args[1]);
        const rs = createReadStream(pathToFile);
        const ws = createWriteStream(pathToDestination);
        try {
            await pipeline(rs, createBrotliCompress(), ws);
        } catch(err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
};

const decompress = async (args) => {
     if(args.length<2) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const pathToFile=path.resolve(process.cwd(), args[0]);
        const pathToDestination=path.resolve(process.cwd(), args[1]);
        const rs = createReadStream(pathToFile);
        const ws = createWriteStream(pathToDestination);
        try {
            await pipeline(rs, createBrotliDecompress(), ws);
        } catch(err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
};

export { compress, decompress };