import { pipeline } from 'node:stream/promises';
import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { Transform } from 'node:stream';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const calculateHash = async (args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const filePath = path.resolve(process.cwd(), args.join(' '));
        try{
            const hash = createHash('sha256');
            await pipeline(
                createReadStream(filePath),
                new Transform({
                transform(chunk, _, callback) {
                    hash.update(chunk.toString());
                    callback();
                },
                flush(callback){
                    this.push(hash.digest('hex') + '\n');
                    callback();
                }
                }),
                process.stdout,
                {end: false}
            );
        } catch (err) {
            console.log(err);
            console.error(OPERATION_FAILED_MSG);
        }
        
    }
};

export {calculateHash};