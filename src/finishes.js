import {stoneGrain} from './grain.js'

// Distances in metres. Use the continuous surface derivatives, not fract's
// discontinuities, so the mortar and worn lips don't sparkle in motion.
const common=`
 float hashCell(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float groove(float d,float r,float aa){return (1.-smoothstep(max(.0,r-aa),r+aa,d))*min(1.,r/aa);}
 vec2 jointMask(vec2 d,vec2 r,vec2 aa){
  return (1.-smoothstep(max(vec2(0.),r-aa),r+aa,d))*min(vec2(1.),r/aa);
 }
`
const pavers=`
 vec2 uvStone=vMapUv*vec2(10.,16.);
 // The base colour tile's top-down row 15 is UV row 0: align the joints
 // to the actual block colours rather than putting a seam mid-stone.
 uvStone.x-=.5*mod(floor(uvStone.y)+1.,2.);
 vec2 tile=floor(uvStone),st=fract(uvStone);
 vec2 fw=max(fwidth(vMapUv)*3.6,vec2(.0004));
 vec2 joint=min(st,1.-st)*vec2(.6,.375);
 float wear=hashCell(tile),oxide=hashCell(tile+vec2(2.6,.9));
 // Each cut exposes a different patch. Explicit gradients keep the offset
 // between blocks out of the mip selection. One lookup for XY, AO and polish.
 vec2 field=vNormalMapUv*12.83;
 vec4 grit=textureGrad(normalMap,field+vec2(wear,oxide),dFdx(field),dFdy(field));
 float quartz=.72-grit.a;
 float pit=1.-grit.b;
 vec2 chip=vec2(clamp(.0034+.0016*(wear-.5)+.014*pit-.003*quartz,.0022,.008));
 vec2 gap=jointMask(joint,chip,fw);
 vec2 lip=jointMask(joint,chip+.0055,fw);
 vec2 damp=jointMask(joint,chip+.018,fw);
 float mortar=max(gap.x,gap.y);
 float border=max(damp.x,damp.y);
 float rim=max(lip.x,lip.y)-mortar;
 float block=1.-smoothstep(.052,.21,max(fw.x,fw.y));
 vec3 tint=mix(vec3(.91,.95,1.01),vec3(1.08,1.025,.96),oxide);
 diffuseColor.rgb*=mix(vec3(1.),tint*(.885+.295*wear),block);
 diffuseColor.rgb*=(1.+.57*quartz+.105*rim-.14*border);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.057,.049,.044)*(.92+quartz),mortar*.94);
 vec2 slope=(grit.rg*2.-1.)*.81+sign(st-.5)*(lip-gap)*(.39*block);
 float occlusion=grit.b*(1.-.31*mortar-.085*border);
 float finishRough=grit.a+.13*border+.11*(wear-.5)*block;
`
const decking=`
 vec2 wood=vMapUv*4.;
 float plank=floor(wood.y*8.);
 float edgeShift=hashCell(vec2(plank,2.4));
 vec2 board=vec2(wood.x*.5+edgeShift,wood.y*8.);
 vec2 st=fract(board),joint=min(st,1.-st)*vec2(2.,.125);
 vec2 fw=max(vec2(.00025),fwidth(wood)*.6);
 float boardDetail=1.-smoothstep(.018,.078,fw.y);
 float seed=hashCell(floor(board));
 vec2 gap=jointMask(joint,vec2(.0031,.0027),fw);
 vec2 lip=jointMask(joint,vec2(.008,.0068),fw);
 float seam=max(gap.x,gap.y),bevel=max(lip.x,lip.y);
 float knotX=(st.x-.13-seed*.74)*2.,knotY=(st.y-.19-.61*edgeShift)*.125;
 float knotD=length(vec2(knotX*.48,knotY));
 float curl=exp(-knotD*38.)*smoothstep(.22,.45,seed)*boardDetail;
 // Earlywood bends around the knot, with narrow, darker latewood streaks.
 float fibre=wood.y+sin(wood.x*2.1+seed*5.)*.008+sin(wood.x*5.8+seed*17.)*.0026
           -curl*.025*clamp(knotY*78.,-1.,1.);
 float phase=fibre*425.+sin(fibre*206.+edgeShift*25.)*1.28+seed*91.;
 float detail=1.-smoothstep(1.15,3.5,fwidth(phase));
 float rings=sin(phase);
 float latewood=smoothstep(.5,1.,rings);
 // Stretch the mipmapped pore field along the board rather than drawing
 // another high-frequency sine. No discrete screen-space relief derivatives.
 vec4 pores=texture2D(normalMap,vec2(wood.x*.17+seed,fibre*3.1));
 float grain=detail*(.06-.23*latewood-.074*rings)+.55*(.72-pores.a);
 float rot=seed*23.;vec2 flange=joint-vec2(.035,.023);
 float aa=max(fw.x,fw.y);
 float cap=groove(length(flange),.0051,aa);
 float head=groove(length(flange),.0036,aa);
 float slot=groove(abs(dot(flange,vec2(sin(rot),cos(rot)))),.0007,aa)*head;
 float cut=mix(.5,seed,boardDetail);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.237,.17),.22+cut*.22);
 diffuseColor.rgb*=max(.29,.9+.28*cut+grain-.85*curl+.16*curl*rings*detail);
 diffuseColor.rgb*=(1.-.77*seam)*(1.-.28*bevel);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038),cap);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.425,.395,.352),head-slot);
 vec2 slope=sign(st-.5)*(lip-gap)*(.46*boardDetail);
 slope.y+=.49*(pores.g-.5)+.052*cos(phase)*detail;
 slope+=sign(st-.5)*flange*58.*(cap-head);
 float occlusion=1.-.4*seam-.17*bevel-.2*(cap-head);
 float finishRough=.58+.16*cut+.09*latewood*detail+.23*(pores.a-.72)-.41*head;
`
export function finish(material,wood){
 // Let Three compute the cotangent frame, including mirrored +V on the
 // upward-facing paving and the rotated spans. Reuse our single packed read.
 material.normalMap=stoneGrain()
 material.customProgramCacheKey=()=>wood?'coastal-pine':'flamed-granite'
 material.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('void main() {',common+'\nvoid main() {')
   .replace('#include <color_fragment>','#include <color_fragment>\n'+(wood?decking:pavers))
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(finishRough,.16,.98);')
   .replace('#include <normal_fragment_maps>','normal=normalize(tbn*vec3(slope,1.));')
   .replace('#include <aomap_fragment>',`#include <aomap_fragment>
     reflectedLight.indirectDiffuse*=occlusion;
     reflectedLight.indirectSpecular*=occlusion;`)
 }
 return material
}
