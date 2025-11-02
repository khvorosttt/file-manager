import fs from 'fs/promises';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const rn = async(args) => {
    if(args.length<2) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const pathToFile = path.resolve(process.cwd(), args[0]);
        const newFileName = path.resolve(process.cwd(), args[1]);
        try{
            await fs.access(newFileName);
            throw new Error();
        } catch(err) {
            if (err.code !== 'ENOENT') {
                console.error(OPERATION_FAILED_MSG);
                return;
            }
        }
        try{
            await fs.rename(pathToFile, newFileName);
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
}

export { rn }