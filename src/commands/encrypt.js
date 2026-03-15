import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { pipeline } from 'stream/promises'

export async function encrypt(currentDir, args) {

    const inputIndex = args.indexOf('--input')
    const outputIndex = args.indexOf('--output')
    const passIndex = args.indexOf('--password')

    if (inputIndex === -1 || outputIndex === -1 || passIndex === -1) {
        console.log('Invalid input')
        return
    }

    const inputPath = path.resolve(currentDir, args[inputIndex + 1])
    const outputPath = path.resolve(currentDir, args[outputIndex + 1])
    const password = args[passIndex + 1]

    try {

        const salt = crypto.randomBytes(16)
        const iv = crypto.randomBytes(12)

        const key = await new Promise((resolve, reject) => {
            crypto.pbkdf2(password, salt, 100000, 32, 'sha256', (err, key) => {
                if (err) reject(err)
                else resolve(key)
            })
        })

        const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)

        const readStream = fs.createReadStream(inputPath)
        const writeStream = fs.createWriteStream(outputPath)
        writeStream.write(salt)
        writeStream.write(iv)

        await pipeline(
            readStream,
            cipher,
            writeStream
        )
        const authTag = cipher.getAuthTag()

        await fs.promises.appendFile(outputPath, authTag)

    } catch {
        console.log('Operation failed')
    }
}