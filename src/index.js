import readline from 'readline';
import os from 'node:os';
import fs from 'fs/promises';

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

rl.on('line', (data) => {
    const [operation, ...args] = data.split(' ');
    if(operation==='.exit') {
        rl.close();
    }
    else if(operation === 'up') {
        up();
        currentDir();
        rl.prompt();
    } else if(operation === 'cd') {
        cd(args);
        currentDir();
        rl.prompt();
    } else {
        ls();
    }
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
            //console.log(err);
            //throw new Error('Directory not found');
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