import {build} from 'esbuild'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const lock=JSON.parse(read('src/workshop.lock.json')),hash=b=>createHash('sha256').update(b).digest('hex')
assert.equal(lock.schema,1);assert.equal(lock.three,JSON.parse(read('node_modules/three/package.json')).version)
assert.equal(lock.file,'workshop-'+lock.files[lock.file].slice(0,12)+'.js')
for(const [path,expected] of Object.entries(lock.files))assert.equal(hash(read(path)),expected,'pin mismatch: '+path)
const bundle=await build({entryPoints:['src/main.js'],format:'esm',target:'es2020',minify:true,bundle:true,legalComments:'inline',define:{WORKSHOP_FILE:JSON.stringify('./'+lock.file)},write:false,metafile:true})
assert(!Object.keys(bundle.metafile.inputs).some(f=>/fflate|workshop-|\/audio\.js/.test(f)))
const code=bundle.outputFiles[0].contents,id=hash(code).slice(0,12),file=`coast-${id}.js`
write(file,code)
const html=read('src/index.html','utf8').replace('./coast.js','./'+file)
write('index.html',html)
write('licenses.txt',read('node_modules/three/LICENSE','utf8').trim()+'\n\nfflate (workshop)\n'+read('src/fflate.LICENSE','utf8').trim()+'\n')
console.log(file,code.length,'bytes, entry gzip',gzipSync(code,{level:9}).length+gzipSync(html,{level:9}).length,'lazy',lock.file,gzipSync(read(lock.file)).length)
