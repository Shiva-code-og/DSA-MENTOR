const {runCode} = require('./judge') 

function generateArrayInput(size) {
    const arr = Array.from({length:size},()=>
        Math.floor(Math.random()*1000)-500
    )
    return `${size}\n${arr.join(' ')}`
}

async function empiricalCheck(language,code,sizes = [100,500,1000,5000]) {
    const timings = [] 
    for (const size of sizes) {
        const input = generateArrayInput(size) ;
        const start = Date.now() 
        await runCode(language,code,input)
        const elapsed = Date.now() - start 
        timings.push({size,elapsedMs:elapsed})
    }
    return timings 
}

module.exports = {empiricalCheck} ;