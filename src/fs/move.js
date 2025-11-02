import fs from 'fs/promises';
import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const mv = async(args) => {
    if(args.length<2) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const pathToFile = path.resolve(process.cwd(), args[0]);
        const newPathToFile = path.resolve(process.cwd(), args[1], args[0]);
        try{
            await fs.access(newPathToFile);
            throw new Error();
        } catch(err) {
            if (err.code !== 'ENOENT') {
                console.error(OPERATION_FAILED_MSG);
                return;
            }
        }
        try{
            await pipeline(createReadStream(pathToFile), createWriteStream(newPathToFile));
            await fs.rm(pathToFile);
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
}

export { mv };