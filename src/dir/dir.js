import fs from 'fs/promises';
import path from 'node:path';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from '../consts/error_consts.js';

const currentDir = () => {
    console.log(`You are currently in ${process.cwd()}`);
};

const up = () => {
    process.chdir('..');
}

const cd = async (args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const dirPath = path.resolve(process.cwd(), args.join(' '));
        try{
            await fs.access(dirPath);
            process.chdir(dirPath);
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
};

const ls = async() => {
    const dirContent = await fs.readdir(process.cwd());
    const directoryType = 'directory';
    const fileType = 'file';
    const dirArray = [];
    const filesArray = [];
    await Promise.all(dirContent.map(async(item) => {
        const itemInfo = await fs.stat(item);
        if(itemInfo.isDirectory()) {
            dirArray.push({Name:item, Type: directoryType});
        } else {
            filesArray.push({Name:item, Type: fileType});
        }
    }));
    dirArray.sort((a,b) => a.name < b.name);
    filesArray.sort((a,b) => a.name < b.name);
    console.table([...dirArray, ...filesArray])
}

const mkdir = async (args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const dirPath = path.resolve(process.cwd(), args.join(' '));
        try{
            await fs.mkdir(dirPath);
        } catch (err) {
            console.error(OPERATION_FAILED_MSG);
        }
    }
};

export {currentDir, up, cd, ls, mkdir};