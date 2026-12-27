// Detailed features are filtered in the footprint of the projected material.
// The underlying seeded canvas is a mipmapped aggregate / pore field.
const common=`
 float hashCell(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float stoneFleck(vec2 p){return texture2D(map,p).r;}
 float groove(float d,float r,float aa){return (1.-smoothstep(max(.0,r-aa),r+aa,d))*min(1.,r/aa);}
`
const pavers=`
 vec2 uvStone=vMapUv*vec2(10.,16.);
 uvStone.x-=.5*mod(floor(uvStone.y),2.);
 vec2 tile=floor(uvStone),st=fract(uvStone);
 vec2 filterW=max(fwidth(vMapUv)*6.,vec2(.0004));
 vec2 joint=min(st,1.-st)*vec2(.6,.375);
 float pebble=stoneFleck(vMapUv*2.47)-.395;
 float grain=stoneFleck(vMapUv*5.1+vec2(.35,.44))-.395;
 float crystal=stoneFleck(vMapUv*.337)-.395;
 float wear=hashCell(tile);
 float reliefNoise=pebble+.8*grain+.19*crystal;
 float chip=max(.002,.0039+.0019*(wear-.5)+.012*reliefNoise);
 float cement=max(groove(joint.x,chip,filterW.x),groove(joint.y,chip,filterW.y));
 float bevel=max(groove(joint.x,chip+.005,filterW.x),groove(joint.y,chip+.005,filterW.y));
 float pocket=max(groove(joint.x,.025,filterW.x),groove(joint.y,.025,filterW.y));
 float vein=sin(dot(vMapUv,vec2(39.,66.))+wear*18.+4.*sin(vMapUv.y*27.)+2.*crystal);
 float tonal=.88+.36*wear+.65*reliefNoise+.14*crystal+.033*vein;
 vec3 stoneTint=mix(vec3(.89,.94,1.02),vec3(1.09,1.02,.96),hashCell(tile+vec2(2.6,.9)));
 diffuseColor.rgb*=max(.23,tonal)*stoneTint*(1.-.135*pocket);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.068,.053,.046)*(.84+pebble),cement*.89);
 float reliefValue=.089*reliefNoise-.24*bevel-.12*cement;
 float gloss=.56+.24*wear+.22*pocket+.13*pebble;
`
const decking=`
 vec2 wood=vMapUv*4.;
 float plank=floor(wood.y*8.);
 float edgeShift=hashCell(vec2(plank,2.4));
 vec2 board=vec2(wood.x*.5+edgeShift,wood.y*8.);
 float seed=hashCell(floor(board));
 vec2 st=fract(board),joint=min(st,1.-st)*vec2(2.,.125);
 vec2 fw=max(vec2(.00025),fwidth(wood));
 float seam=max(groove(joint.x,.0031,fw.x),groove(joint.y,.0027,fw.y));
 float bevel=max(groove(joint.x,.008,fw.x),groove(joint.y,.0068,fw.y));
 float knotX=(st.x-.13-seed*.74)*2.,knotY=(st.y-.19-.61*edgeShift)*.125;
 float knotD=length(vec2(knotX*.48,knotY));
 float curl=exp(-knotD*44.)*smoothstep(.11,.27,seed);
 float fibre=wood.y+sin(wood.x*2.1+seed*5.)*.008+sin(wood.x*5.8+seed*17.)*.0026+curl*.022*sign(knotY);
 float rings=sin(fibre*495.+sin(fibre*287.+edgeShift*25.)*1.4+seed*91.);
 float rays=sin(fibre*1020.+rings+.18*sin(wood.x*37.));
 float pores=stoneFleck(wood*vec2(.063,.83))-.24;
 float detail=1.-smoothstep(.002,.015,fw.y);
 float grain=detail*(.14*rings+.084*rays)+.44*pores;
 float rot=seed*23.;vec2 flange=joint-vec2(.035,.023);
 float aa=max(fw.x,fw.y);
 float cap=groove(length(flange),.0051,aa);
 float head=groove(length(flange),.0036,aa);
 float slot=groove(abs(dot(flange,vec2(sin(rot),cos(rot)))),.0007,aa)*head;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.237,.17),.22+seed*.22);
 diffuseColor.rgb*=max(.29,.9+.28*seed+grain-.71*curl+.17*curl*rings);
 diffuseColor.rgb*=1.-.79*seam-.29*bevel;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038),cap);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.425,.395,.352),head-slot);
 float reliefValue=.085*grain-.24*bevel-.1*seam-.14*curl-.19*cap+.12*head;
 float gloss=.58+.19*seed+.06*rings*detail-.44*head;
`
export function finish(material,wood){
 material.customProgramCacheKey=()=>wood?'coastal-pine':'flamed-granite'
 material.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('void main() {',common+'\nvoid main() {')
   .replace('#include <color_fragment>','#include <color_fragment>\n'+(wood?decking:pavers))
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(gloss,.14,.98);')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     vec3 bevelOffset=vec3(-dFdx(reliefValue),-dFdy(reliefValue),0.);
     normal=normalize(normal+bevelOffset-normal*dot(normal,bevelOffset));`)
 }
 return material
}

export function wind(material,clock,flex){
 material.customProgramCacheKey=()=>`pine-${flex}`
 material.onBeforeCompile=s=>{
  s.uniforms.windTime=clock
  s.vertexShader='uniform float windTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec3 root=instanceMatrix[3].xyz;
    float phase=dot(root.xz,vec2(.34,.17)),cycle=windTime*(6.2831853/2400.);
    float gust=sin(phase+615.*cycle)+.36*cos(phase*2.17+1335.*cycle-root.y*.84)+.21*sin(phase*3.2+1968.*cycle+position.z*2.8);
    float strength=smoothstep(.4,5.,root.y)*${flex.toFixed(3)};
    vec3 flex=vec3(-1.,.26,-.44)*gust*strength*(1.+.23*position.y);
    transformed+=flex*mat3(instanceMatrix);`)
 }
 return material
}
