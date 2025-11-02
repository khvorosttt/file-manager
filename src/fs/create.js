import fs from 'fs/promises';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from "../consts/error_consts.js";

const add = async (args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const filePath = path.resolve(process.cwd(), args.join(' '));
        try{
            await fs.writeFile(filePath, '');
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
};

export { add };