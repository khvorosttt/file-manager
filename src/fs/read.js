import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createReadStream } from 'node:fs';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from "../consts/error_consts.js";

const cat = async(args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const filePath = path.resolve(process.cwd(), args.join(' '));
        console.log(filePath);
        try{
            await pipeline(createReadStream(filePath), process.stdout, { end: false });
        } catch (err) {
            console.log(err);
            console.error(OPERATION_FAILED_MSG);
        }
    }
}

export { cat };