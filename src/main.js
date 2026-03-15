import { stdin, stdout } from 'process'
import readline from 'readline'
import path from 'path';
import fs from 'fs';
import { csvToJson } from './commands/csvToJson.js'

let pathCurrent = process.cwd();

const commands = ['.exit', 'ls', 'cd', 'up', 'csv-to-json', 'json-to-csv', 'count', 'hash', 'encrypt', 'decrypt', 'log-stats', 'hash-compare'];

const rl = readline.createInterface({input: stdin, output: stdout, prompt: '> '})

console.log(`Welcome to Data Processing CLI!\nYou are currently in ${pathCurrent}`)

rl.on('SIGINT', () => {
    console.log('\nThank you for using Data Processing CLI!')
    process.exit(0)
})

rl.prompt()

rl.on('line', async (input)=>{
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
        rl.prompt()
        return;
    }
    if (command === 'up') {
    pathCurrent = path.dirname(pathCurrent)
}   
    if (command === 'cd') {
    if (!args[0]) {
        console.log('Invalid input'); 
    } else {
        const targetPath = path.resolve(pathCurrent, args[0]);
        fs.promises.stat(targetPath)
            .then(stats => {
                if (stats.isDirectory()) {
                    pathCurrent = targetPath;
                } else {
                    console.log('Operation failed');
                }
                console.log(`You are currently in ${pathCurrent}`);
                rl.prompt();
            })
            .catch(() => {
                console.log('Operation failed');
                console.log(`You are currently in ${pathCurrent}`);
                rl.prompt();
            });
        return;
    }
}  if (command === 'ls') {
    fs.promises.readdir(pathCurrent, { withFileTypes: true })
        .then(entries => {
            const folders = [];
            const files = [];

            entries.forEach(entry => {
                if (entry.isDirectory()) {
                    folders.push(entry.name);
                } else if (entry.isFile()) {
                    files.push(entry.name);
                }
            });

            folders.sort();
            files.sort();

            folders.forEach(name => console.log(`${name}    [folder]`));
            files.forEach(name => console.log(`${name}    [file]`));

            rl.prompt();
        })
        .catch(() => {
            console.log('Operation failed');
            rl.prompt();
        });
    return;
}
if (command === 'csv-to-json') {
    await csvToJson(pathCurrent, args)
}
    console.log(`You are currently in ${pathCurrent}`)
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



  


