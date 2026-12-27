import * as T from 'three'
import assert from 'node:assert/strict'
import {hands} from '../src/hands.js'
import {buildings} from '../src/buildings.js'
import {dawn} from '../src/dawn.js'
for(const low of [true,false]){
 const scene=new T.Scene(),sea=hands(scene,low),size=o=>new T.Box3().setFromObject(o,true).getSize(new T.Vector3()).toArray().map(n=>+n.toFixed(3))
 const dims=size(sea);console.log({low,sea:dims,others:scene.children.map(size)})
 assert(Math.abs(dims[1]-8.5)<.08)
 const blocks=[];buildings(scene,(...a)=>blocks.push(a));assert(blocks.length>20)
 const update=dawn(scene,new T.Vector3(.876,.065,.477).normalize(),low);update(12,new T.PerspectiveCamera())
 scene.traverse(o=>{if(o.isMesh){const g=o.geometry;for(const [id,attr] of Object.entries(g.attributes))assert(attr.array.every(Number.isFinite),id);if(g.index)assert(g.index.array.every(i=>i<g.attributes.position.count))}})
}
