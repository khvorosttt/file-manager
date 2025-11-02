import readline from 'readline';

let username;

const greating = () => {
    const args = process.argv.slice(2);
    const userString = args.find(item => item.startsWith('--username'));
    const usernameValue = userString.slice(userString.indexOf('=')+1);
    username = usernameValue;
    console.log(`Welcome to the File Manager, ${username}!`);
}

greating();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${username}, goodbye!`)
});

rl.on('line', (data) => {
    if(data==='.exit') {
        rl.close();
    }
    currentDir();
});

const currentDir = () => {
    console.log(`You are currently in ${process.cwd()}`);
};