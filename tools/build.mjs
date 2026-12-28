import {build} from 'esbuild'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {basename} from 'node:path'
import assert from 'node:assert/strict'
const lock=JSON.parse(read('src/workshop.lock.json')),hash=b=>createHash('sha256').update(b).digest('hex')
assert.equal(lock.schema,1);assert.equal(lock.three,JSON.parse(read('node_modules/three/package.json')).version)
assert.equal(lock.file,'workshop-'+lock.files[lock.file].slice(0,12)+'.js')
for(const [path,expected] of Object.entries(lock.files))assert.equal(hash(read(path)),expected,'pin mismatch: '+path)
const bundle=await build({entryPoints:['src/main.js'],format:'esm',target:'es2020',minify:true,bundle:true,legalComments:'inline',define:{WORKSHOP_FILE:JSON.stringify('./'+lock.file)},write:false,metafile:true,
 splitting:true,outdir:'.',chunkNames:'coast-[hash]',loader:{'.css':'text'}})
assert(!Object.keys(bundle.metafile.inputs).some(f=>/fflate|workshop-|\/audio\.js/.test(f)))
const code=bundle.outputFiles.find(f=>basename(f.path)==='main.js').contents,id=hash(code).slice(0,12),file=`coast-${id}.js`
for(const f of bundle.outputFiles)if(f.contents!==code)write(f.path,f.contents)
const initial=new Set()
function collect(name){
 if(initial.has(name))return
 initial.add(name)
 const output=bundle.metafile.outputs[name]
 assert(!Object.keys(output.inputs).some(f=>/fired|calendar|astronomy-engine|korean-lunar|four\/(saju|astro|yi|tarot|deck|guide)/.test(f)),'room in critical path')
 for(const i of output.imports)if(!i.external&&i.kind==='import-statement')collect(i.path)
}
collect('main.js')
write(file,code)
const html=read('src/index.html','utf8').replace('./coast.js','./'+file)
write('index.html',html)
const astronomy=read('node_modules/astronomy-engine/esm/astronomy.js','utf8').split('*/')[0].replace('/**','').trim()
write('licenses.txt',read('node_modules/three/LICENSE','utf8').trim()+'\n\nfflate (workshop)\n'+read('src/fflate.LICENSE','utf8').trim()+'\n\nkorean-lunar-calendar\n'+read('node_modules/korean-lunar-calendar/LICENSE','utf8')+'\n'+astronomy+'\n')
const first=bundle.outputFiles.filter(f=>initial.has(basename(f.path)))
console.log(file,'first files',first.length,'entry gzip incl HTML',first.reduce((n,f)=>n+gzipSync(f.contents,{level:9}).length,gzipSync(html,{level:9}).length),'lazy chunks',bundle.outputFiles.length-first.length,'+ workshop')
