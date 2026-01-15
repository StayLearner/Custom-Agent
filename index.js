import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';


export async function main() {
    const rl = readline.createInterface({ input, output });
    
    while(true){
    const terminalInput = await rl.question('What do you think of Node.js? ');
    console.log(`Thank you for your valuable feedback: ${terminalInput}`);

     if(terminalInput.input === exit) break;
    }
    rl.close();

}

main();