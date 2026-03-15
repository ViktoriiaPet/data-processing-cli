import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

export async function hash(currentDir, args) {

    const inputIndex = args.indexOf('--input')
    const algoIndex = args.indexOf('--algorithm')
    const saveFlag = args.includes('--save')

    if (inputIndex === -1) {
        console.log('Invalid input')
        return
    }

    const inputPath = path.resolve(currentDir, args[inputIndex + 1])

    const algorithm = algoIndex !== -1
        ? args[algoIndex + 1]
        : 'sha256'

    const supported = ['sha256', 'md5', 'sha512']

    if (!supported.includes(algorithm)) {
        console.log('Operation failed')
        return
    }

    try {

        const hash = crypto.createHash(algorithm)
        const readStream = fs.createReadStream(inputPath)

        readStream.on('data', (chunk) => {
            hash.update(chunk)
        })

        readStream.on('end', async () => {

            const result = hash.digest('hex')

            console.log(`${algorithm}: ${result}`)

            if (saveFlag) {

                const fileName = path.basename(inputPath)
                const dir = path.dirname(inputPath)

                const outputFile = path.join(dir, `${fileName}.${algorithm}`)

                await fs.promises.writeFile(outputFile, result)
            }
        })

        readStream.on('error', () => {
            console.log('Operation failed')
        })
    } catch {
        console.log('Operation failed')
    }
}