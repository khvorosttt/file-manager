import fs from 'fs/promises';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const rm = async(args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const fileName = path.resolve(process.cwd(), args.join(' '));
        try{
            await fs.rm(fileName);
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
}

export { rm };