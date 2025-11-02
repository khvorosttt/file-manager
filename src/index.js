import readline from 'readline';
import os from 'node:os';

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
    if(data==='.exit') {
        rl.close();
    }
    else if(data === 'up') {
        up();
        currentDir();
        rl.prompt();
    }
});

const currentDir = () => {
    console.log(`You are currently in ${process.cwd()}`);
};

const up = () => {
    process.chdir('..');
}