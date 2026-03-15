import fs from 'fs'
import path from 'path'
import { Transform } from 'stream'
import { pipeline } from 'stream/promises'

export async function csvToJson(currentDir, args) {
    const inputIndex = args.indexOf('--input')
    const outputIndex = args.indexOf('--output')

    if (inputIndex === -1 || outputIndex === -1) {
        console.log('Invalid input')
        return
    }

    const inputPath = path.resolve(currentDir, args[inputIndex + 1])
    const outputPath = path.resolve(currentDir, args[outputIndex + 1])

    try {

        const readStream = fs.createReadStream(inputPath)
        const writeStream = fs.createWriteStream(outputPath)

        let headers = null
        let firstObject = true

        const transformStream = new Transform({
            readableObjectMode: false,
            transform(chunk, encoding, callback) {

                const lines = chunk.toString().split('\n').filter(Boolean)

                let result = ''

                for (let line of lines) {

                    if (!headers) {
                        headers = line.split(',')
                        result += '[\n'
                        continue
                    }

                    const values = line.split(',')
                    const obj = {}

                    headers.forEach((header, i) => {
                        obj[header] = values[i]
                    })

                    const json = JSON.stringify(obj, null, 2)

                    if (!firstObject) {
                        result += ',\n'
                    }

                    result += json
                    firstObject = false
                }

                callback(null, result)
            },

            flush(callback) {
                callback(null, '\n]')
            }
        })

        await pipeline(
            readStream,
            transformStream,
            writeStream
        )

    } catch {
        console.log('Operation failed')
    }
}