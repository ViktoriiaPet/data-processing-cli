import { stdin, stdout } from 'process'
import readline from 'readline'

const pathCurrent = process.cwd();

const rl = readline.createInterface({input: stdin, output: stdout, prompt: '> '})

console.log(`Welcome to Data Processing CLI!\nYou are currently in ${pathCurrent}`)

rl.prompt()

rl.on('line', (input)=>{
    console.log(input)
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



  


