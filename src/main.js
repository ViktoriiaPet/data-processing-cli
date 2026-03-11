import { stdin, stdout } from 'process'
import readline from 'readline'
import os from 'os';

const pathCurrent = process.cwd();

const commands = ['.exit', 'ls', 'cd', 'up', 'csv-to-json', 'json-to-csv', 'count', 'hash', 'encrypt', 'decrypt', 'log-stats', 'hash-compare'];

const rl = readline.createInterface({input: stdin, output: stdout, prompt: '> '})

console.log(`Welcome to Data Processing CLI!\nYou are currently in ${pathCurrent}`)

rl.on('SIGINT', () => {
    console.log('\nThank you for using Data Processing CLI!')
    process.exit(0)
})

rl.prompt()

rl.on('line', (input)=>{
    console.log(input)

    const trimmedInput = input.trim();

    if (input.trim() === '.exit') {
    console.log('Thank you for using Data Processing CLI!')
    process.exit(0)
}

    const parts = trimmedInput.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

        if (!commands.includes(command)) {
        console.log('Invalid input');
    } else {
        console.log(`Command: ${command}, Args: ${args.join(' ')}`);
    }


    console.log("parts:", parts, "command", command, "args", args)
    rl.prompt()
})



/*rl.question(`Welcome to Data Processing CLI! /n You are currently in ${pathCurrent}`, (hello) => {
    //console.log('Hello')
   // RL.setPrompt('>')
    rl.prompt('>')
    rl.on('line', ()=>{
        rl.close()
    })
})
*/



  


