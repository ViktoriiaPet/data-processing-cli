import path from 'path'
import fs from 'fs'

export async function handleNavigation(command,args,setPath,currentPath,rl){

if(command === 'up'){
    setPath(path.dirname(currentPath))
    return true
}
if(command === 'cd'){
    if(!args[0]){
        console.log('Invalid input')
        return true
    }
    const targetPath = path.resolve(currentPath,args[0])

try{
        const stats = await fs.promises.stat(targetPath)
        if(stats.isDirectory()){
            setPath(targetPath)
        }else{
            console.log('Operation failed')
        }
    }catch{
        console.log('Operation failed')
    }
    return true
}
if(command === 'ls')  {
    try{
        const entries = await fs.promises.readdir(currentPath,{withFileTypes:true})

        const folders=[]
        const files=[]

        entries.forEach(entry=>{
            if(entry.isDirectory()){
                folders.push(entry.name)
            }else if(entry.isFile()){
                files.push(entry.name)
            }
        })
        folders.sort()
        files.sort()

        folders.forEach(name=>console.log(`${name}    [folder]`))
        files.forEach(name=>console.log(`${name}    [file]`))

    }catch{
        console.log('Operation failed')
    }
    return true
}
return false

}