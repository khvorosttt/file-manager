const greating = () => {
    const args = process.argv.slice(2);
    const userString = args.find(item => item.startsWith('--username'));
    const username = userString.slice(userString.indexOf('=')+1);
    console.log(`Welcome to the File Manager, ${username}!`);
}

greating();