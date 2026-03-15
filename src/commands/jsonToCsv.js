import fs from 'fs'
import path from 'path'

export async function jsonToCsv(currentDir, args) {

    const inputIndex = args.indexOf('--input')
    const outputIndex = args.indexOf('--output')

    if (inputIndex === -1 || outputIndex === -1) {
        console.log('Invalid input')
        return
    }
    const inputPath = path.resolve(currentDir, args[inputIndex + 1])
    const outputPath = path.resolve(currentDir, args[outputIndex + 1])
    try {
        const data = await fs.promises.readFile(inputPath, 'utf8')
        const json = JSON.parse(data)
if (!Array.isArray(json) || json.length === 0) {
            console.log('Operation failed')
            return
        }

        const headers = Object.keys(json[0])
     const writeStream = fs.createWriteStream(outputPath)
        writeStream.write(headers.join(',') + '\n')
        for (const obj of json) {
            const row = headers.map(h => obj[h] ?? '').join(',')
            writeStream.write(row + '\n')
        }
        writeStream.end()
    } catch {
        console.log('Operation failed')
    }
}