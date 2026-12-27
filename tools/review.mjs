// Portable, offline snapshot of the normal build. No separate entry point or assets.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname} from 'node:path'
import assert from 'node:assert/strict'
const out=process.argv[2]??'.shots/sunrise/호미곶_일출_검토.html'
const page=readFileSync('index.html','utf8'),bundle=readFileSync(page.match(/src="\.\/(coast-[a-f0-9]+\.js)/)[1],'utf8'),notice=readFileSync('licenses.txt','utf8')
const id=createHash('sha256').update(bundle).digest('hex').slice(0,12)
const original=`<script type="module" src="./coast-${id}.js"></script>`
assert(page.includes(original),'build before exporting the review')
const workshop=JSON.parse(readFileSync('src/workshop.lock.json')).file
const portable=bundle.replace('./'+workshop,()=>`data:text/javascript;base64,${readFileSync(workshop).toString('base64')}`)
const review=page.replace(original,()=>`<!-- ${id} / Three.js\n${notice} -->\n<script type="module">\n${portable.replace(/<\/script/gi,'<\\/script')}\n</script>`)
assert(!review.includes('src="./coast-')&&review.includes('OpenStreetMap contributors'))
mkdirSync(dirname(out),{recursive:true});writeFileSync(out,review);assert.equal(readFileSync(out,'utf8'),review)
console.log(id,out,Buffer.byteLength(review),'bytes')
