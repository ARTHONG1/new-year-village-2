import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
await build({entryPoints:['src/main.js'],outfile:'coast.js',format:'esm',target:'es2020',minify:true,bundle:true,legalComments:'inline'})
const id=createHash('sha256').update(readFileSync('coast.js')).digest('hex').slice(0,12)
writeFileSync('index.html',readFileSync('src/index.html','utf8').replace('./coast.js',`./coast.js?v=${id}`))
writeFileSync('licenses.txt',readFileSync('node_modules/three/LICENSE'))
console.log(id,readFileSync('coast.js').length,'bytes')
