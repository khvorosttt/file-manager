import readline from 'readline';
import os from 'node:os';
import fs from 'fs/promises';
import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { Transform } from 'node:stream';
import { createBrotliCompress, createBrotliDecompress } from 'node:zlib';

let username;

const greating = () => {
    const args = process.argv.slice(2);
    const userString = args.find(item => item.startsWith('--username'));
    const usernameValue = userString.slice(userString.indexOf('=')+1);
    username = usernameValue;
    console.log(`Welcome to the File Manager, ${username}!`);
    process.chdir(os.homedir());
}

greating();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
});

rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${username}, goodbye!`)
});

rl.on('line', async(data) => {
    const [operation, ...args] = data.split(' ');
    if(operation==='.exit') {
        rl.close();
        return;
    } else if(operation === 'up') {
        up();
    } else if(operation === 'cd') {
        await cd(args);
    } else if(operation === 'ls') {
        await ls();
    } else if(operation==='cat') {
        await cat(args);
    } else if(operation==='add'){
        await add(args);
    } else if(operation==='mkdir'){
        await mkdir(args);
    } else if(operation==='rn'){
        await rn(args);
    } else if(operation==='cp'){
        await cp(args);
    } else if(operation==='mv'){
        await mv(args);
    } else if(operation==='rm'){
        await rm(args);
    } else if(operation==='os'){
        osInfo(args);
    } else if(operation==='hash'){
        await calculateHash(args);
    } else if(operation==='compress'){
        await compress(args);
    } else if(operation==='decompress'){
        await decompress(args);
    }
    currentDir();
    rl.prompt();
});

const currentDir = () => {
    console.log(`You are currently in ${process.cwd()}`);
};

const up = () => {
    process.chdir('..');
}

const cd = async (args) => {
    if(!args.length) {
        console.log('Directory not found');
    } else {
        const path = args.length===1 ? args[0] : args.join(' ');
        try{
            await fs.access(path);
            process.chdir(path);
        } catch (err) {
            console.log('Directory not found');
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

const cat = async(args) => {
    if(!args.length) {
        console.log('File not found');
    } else {
        const filePath = args.length===1 ? args[0] : args.join(' ');
        try{
            await pipeline(createReadStream(filePath), process.stdout, { end: false });
        } catch (err) {
            console.log(err);
            console.log('File not found');
        }
    }
}

const add = async (args) => {
    if(!args.length) {
        console.log('Filename not found');
    } else {
        const fileName = args.length===1 ? args[0] : args.join(' ');
        const filePath = path.join(process.cwd(), fileName);
        try{
            await fs.writeFile(filePath, '');
        } catch (err) {
            console.log(err);
            console.log('File not create');
        }
    }
};

const mkdir = async (args) => {
    if(!args.length) {
        console.log('Dirname not found');
    } else {
        const dirName = args.length===1 ? args[0] : args.join(' ');
        const dirPath = path.join(process.cwd(), dirName);
        try{
            await fs.mkdir(dirPath);
        } catch (err) {
            console.log(err);
            console.log('Dirname not create');
        }
    }
};

const rn = async(args) => {
    if(args.length<2) {
        console.error('Invalid input');
    } else {
        const pathToFile = path.join(process.cwd(), args[0]);
        const newFileName = path.join(process.cwd(), args[1]);
        try{
            await fs.access(newFileName);
            throw new Error();
        } catch(err) {
            if (err.code !== 'ENOENT') {
                console.error('NewFileName is exists');
                return;
            }
        }
        try{
            await fs.rename(pathToFile, newFileName);
        } catch (err) {
            console.log(err);
            console.log('File not rename');
        }
    }
}

const cp = async(args) => {
    if(args.length<2) {
        console.error('Invalid input');
    } else {
        const pathToFile = path.join(process.cwd(), args[0]);
        const copyFilePath = path.join(process.cwd(), args[1], args[0]);
        try{
            await pipeline(createReadStream(pathToFile), createWriteStream(copyFilePath));
        } catch (err) {
            console.log(err);
            console.log('File not copying');
        }
    }
}

const mv = async(args) => {
    if(args.length<2) {
        console.error('Invalid input');
    } else {
        const pathToFile = path.join(process.cwd(), args[0]);
        const newPathToFile = path.join(process.cwd(), args[1], args[0]);
        try{
            await fs.access(newPathToFile);
            throw new Error();
        } catch(err) {
            if (err.code !== 'ENOENT') {
                console.error('File is exists');
                return;
            }
        }
        try{
            await pipeline(createReadStream(pathToFile), createWriteStream(newPathToFile));
            await fs.rm(pathToFile);
        } catch (err) {
            console.log(err);
            console.log('File not moving');
        }
    }
}

const rm = async(args) => {
    if(!args.length) {
        console.log('Filename not found');
    } else {
        const fileName = args.length===1 ? args[0] : args.join(' ');
        try{
            await fs.rm(fileName);
        } catch (err) {
            console.log(err);
            console.log('File not delete');
        }
    }
}

const osInfo = (args) => {
    if(!args.length) {
        console.error('Invalid input');
    } else {
        const typeInfo = args[0].slice(2);
        switch(typeInfo) {
            case 'EOL': console.log(JSON.stringify(os.EOL)); break;
            case 'cpus': cpusInfo(); break;
            case 'homedir': console.log(os.homedir()); break;
            case 'username': console.log(os.userInfo().username); break;
            case 'architecture': console.log(os.arch());
            default: console.error('Invalid input');
        }
    }
}

const cpusInfo = () => {
    const cpus = os.cpus();
    const result = [];
    cpus.map((item) => {
        result.push({
            'Model': item.model,
            'Clock rate (in GHz) ': (item.speed / 1000).toFixed(2),
        })
    });
    console.log(`Amount of CPUS: ${cpus.length}`);
    console.table(result);
}

const calculateHash = async (args) => {
    if(!args.length) {
        console.error('Invalid input');
    } else {
        const filePath = args.length===1 ? args[0] : args.join(' ');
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
            console.error('Operation failed');
        }
        
    }
};

const compress = async (args) => {
     if(args.length<2) {
        console.error('Invalid input');
    } else {
        const pathToFile=args[0];
        const pathToDestination=args[1];
        const rs = createReadStream(pathToFile);
        const ws = createWriteStream(pathToDestination);
        try {
            await pipeline(rs, createBrotliCompress(), ws);
        } catch(err) {
            console.error('Operation failed');
        }
    }
};

const decompress = async (args) => {
     if(args.length<2) {
        console.error('Invalid input');
    } else {
        const pathToFile=args[0];
        const pathToDestination=args[1];
        const rs = createReadStream(pathToFile);
        const ws = createWriteStream(pathToDestination);
        try {
            await pipeline(rs, createBrotliDecompress(), ws);
        } catch(err) {
            console.error('Operation failed');
        }
    }
};