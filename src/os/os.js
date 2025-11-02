import os from 'node:os';
import { INVALID_INPUT_MSG } from '../consts/error_consts.js';

const osInfo = (args) => {
    if(!args.length) {
        console.error(INVALID_INPUT_MSG);
    } else {
        const typeInfo = args[0].slice(2);
        switch(typeInfo) {
            case 'EOL': console.log(JSON.stringify(os.EOL)); break;
            case 'cpus': cpusInfo(); break;
            case 'homedir': console.log(os.homedir()); break;
            case 'username': console.log(os.userInfo().username); break;
            case 'architecture': console.log(os.arch()); break;
            default: console.error(INVALID_INPUT_MSG);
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

export { osInfo };