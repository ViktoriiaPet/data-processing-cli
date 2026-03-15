import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { pipeline } from 'stream/promises'

export async function decrypt(currentDir, args) {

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

        const fd = await fs.promises.open(inputPath, 'r')
   const header = Buffer.alloc(28)
        await fd.read(header, 0, 28, 0)

        const salt = header.subarray(0, 16)
        const iv = header.subarray(16, 28)

        const stats = await fd.stat()
        const fileSize = stats.size

   const authTagBuffer = Buffer.alloc(16)
        await fd.read(authTagBuffer, 0, 16, fileSize - 16)

        await fd.close()

  const key = await new Promise((resolve, reject) => {
            crypto.pbkdf2(password, salt, 100000, 32, 'sha256', (err, key) => {
               if (err) reject(err)
               else resolve(key)
            })
        })

     const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv)
        decipher.setAuthTag(authTagBuffer)

        const readStream = fs.createReadStream(inputPath, {
            start: 28,
            end: fileSize - 17
        })

        const writeStream = fs.createWriteStream(outputPath)

await pipeline(
            readStream,
            decipher,
            writeStream
        )
    } catch {
        console.log('Operation failed')
    }
}