import { stdin, stdout } from 'process'
import readline from 'readline'
import { handleNavigation } from './navigation.js'
import { csvToJson } from './commands/csvToJson.js'
import { jsonToCsv } from './commands/jsonToCsv.js'
import { count } from './commands/count.js'
import { hash } from './commands/hash.js'
import { encrypt } from './commands/encrypt.js'
import { decrypt } from './commands/decrypt.js'

let pathCurrent = process.cwd()
const commands = [
'.exit','ls','cd','up',
'csv-to-json','json-to-csv',
'count','hash','encrypt','decrypt',
'log-stats','hash-compare'
]

export function startRepl(){

const rl = readline.createInterface({
    input: stdin,
    output: stdout,
    prompt: '> '
})

console.log(`Welcome to Data Processing CLI!\nYou are currently in ${pathCurrent}`)
rl.on('SIGINT', () => {
    console.log('\nThank you for using Data Processing CLI!')
    process.exit(0)
})

rl.prompt()

rl.on('line', async (input)=>{
    const trimmedInput = input.trim()
    if (trimmedInput === '.exit') {
        console.log('Thank you for using Data Processing CLI!')
        process.exit(0)
    }
    const parts = trimmedInput.split(' ')
    const command = parts[0]
    const args = parts.slice(1)

    if (!commands.includes(command)) {
        console.log('Invalid input')
        rl.prompt()
        return
    }
    const navigationHandled = await handleNavigation(command,args,(newPath)=>{
        pathCurrent = newPath
    },pathCurrent,rl)

    if(navigationHandled){
        console.log(`You are currently in ${pathCurrent}`)
        rl.prompt()
        return
    }
    if (command === 'csv-to-json') {
        await csvToJson(pathCurrent,args)
    }
    if (command === 'json-to-csv') {
        await jsonToCsv(pathCurrent,args)
    }
    if (command === 'count') {
        await count(pathCurrent,args)
    }
    if (command === 'hash') {
        await hash(pathCurrent,args)
    }
    if (command === 'encrypt') {
        await encrypt(pathCurrent,args)
    }
    if (command === 'decrypt') {
        await decrypt(pathCurrent,args)
    }
    console.log(`You are currently in ${pathCurrent}`)
    rl.prompt()

})

}