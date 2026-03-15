import fs from 'fs'
import path from 'path'

export async function count(currentDir, args) {
    const inputIndex = args.indexOf('--input')

    if (inputIndex === -1) {
        console.log('Invalid input')
        return
    }
    const inputPath = path.resolve(currentDir, args[inputIndex + 1])
    let lines = 0
    let words = 0
    let characters = 0

try {

        const readStream = fs.createReadStream(inputPath, { encoding: 'utf8' })

        readStream.on('data', (chunk) => {

            characters += chunk.length
            const lineMatches = chunk.match(/\n/g)
            if (lineMatches) {
                lines += lineMatches.length
            }
            const wordMatches = chunk.trim().match(/\S+/g)
            if (wordMatches) {
                words += wordMatches.length
            }
        })

        readStream.on('end', () => {

                if (characters > 0) {
        lines += 1
    }

    
            console.log(`Lines: ${lines}`)
            console.log(`Words: ${words}`)
            console.log(`Characters: ${characters}`)
        })

        readStream.on('error', () => {
            console.log('Operation failed')
        })

    } catch {
        console.log('Operation failed')
    }
}