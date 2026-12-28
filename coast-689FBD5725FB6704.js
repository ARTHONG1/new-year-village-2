/*poonhill*/export function build(worldContext){let worldResult;
var ue=M("BoxGeometry");var X=M("BufferAttribute"),Z=M("BufferGeometry");var b=M("Color");var re=M("CylinderGeometry");var D=M("DoubleSide");var ne=M("Float32BufferAttribute");var me=M("IcosahedronGeometry");var de=M("InstancedMesh");var fe=M("MathUtils");var Y=M("Mesh");var he=M("MeshLambertMaterial");var j=M("MeshStandardMaterial");var ge=M("Object3D");var Ce=M("Quaternion");var K=M("ShaderMaterial");var ve=M("SphereGeometry");var $=M("UniformsLib"),J=M("UniformsUtils");var ae=M("Vector3");function M(n){return worldContext.T[n]}var O=Math.PI/180,{lerp:y,smoothstep:F}=fe,{sin:se,cos:Pe,floor:te,abs:w}=Math,ee=(n,l)=>{let d=Math.imul(n,1597334677)^Math.imul(l,3812015801);return d=Math.imul(d^d>>>15,2246822519),((d^d>>>13)>>>0)/2147483648-1};function T(n,l){let d=te(n),i=te(l),p=n-d,m=l-i;return p*=p*(3-2*p),m*=m*(3-2*m),y(y(ee(d,i),ee(d+1,i),p),y(ee(d,i+1),ee(d+1,i+1),p),m)}function B(n,l,d){return[l*se(n*O),1.65+l*Math.tan(d*O),-l*Pe(n*O)]}function Q(n,l,d,i,p,m,e="field"){let r=(i+1)*(p+1),c=new Float32Array(3*r),x=new Float32Array(3*r),t=new(r>65535?Uint32Array:Uint16Array)(6*i*p);for(let u=0,s=0,f=0;u<=p;u++)for(let h=0;h<=i;h++,s++){let v=m(h/i,u/p,h,u);for(let g=0;g<3;g++)c[s*3+g]=v[g],x[s*3+g]=v[g+3];if(h===i||u===p)continue;let C=s+i+1;t[f++]=s,t[f++]=C,t[f++]=s+1,t[f++]=s+1,t[f++]=C,t[f++]=C+1}let o=new Z;o.setAttribute("position",new X(c,3)),o.setAttribute(e,new X(x,3)),o.setIndex(new X(t,1)),o.computeVertexNormals();let a=new Y(o,d);return a.name=l,n.add(a),a}function H(n,l,d,i,[p,m,e],r){let c=[];for(let x=1;x<i.length;x++){let[t,o,a]=i[x-1],[u,s,f]=i[x],h=Math.ceil((u-t)*p);for(let v=0;v<h;v++){let C=v/h,g=y(t,u,C),_=se(Math.PI*C)*e*(T(g*1.7,8)+.49*T(g*5.9,3)+.24*T(g*11,6));c.push([g,y(o,s,C)+_,y(a,f,C)])}}return c.push(i[i.length-1]),Q(n.root,l,d,c.length-1,m+2,(x,t,o,a)=>{let[u,s,f]=c[o],h=Math.max(0,(a-2)/m),[v,C,g,_,I,A=0]=r(u,s,f,h);return a<2&&(v+=(2-a)*f*.13,C-=a?5:30),[...B(u+A,v,C),g,_,I]})}var q=`
  float grain(vec2 p){
    vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
    q += dot(q, q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float vein(vec2 p){
    vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
    return mix(mix(grain(i),grain(i+vec2(1.,0.)),u.x),
               mix(grain(i+vec2(0.,1.)),grain(i+1.),u.x),u.y);
  }
`,Se=n=>({...J.clone($.fog),solarDir:{value:n.sun},solarTint:n.solarRGB,freeTime:n.clock}),Me=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,ye=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function _e(n,l,d){return new K({name:"Wind slab · blue ice · exposed ribs",side:D,fog:!0,uniforms:{...Se(n),bed:{value:new b(l)},blue:{value:new b(d)}},vertexShader:Me,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 solarDir, solarTint, bed, blue;
      varying vec3 vField, vP, vN;
      ${q}
      void main(){
        vec3 n = normalize(vN + vec3(0.,.00001,0.));
        vec3 face = normalize(cross(dFdx(vP),dFdy(vP)));
        if(dot(n,face)<0.) n=-n;
        n=normalize(mix(n,face,.32));
        float level=clamp(vField.y,0.,1.);
        vec2 p=vec2(vP.x*.83+vP.z*.62+vP.y*.18, vP.y+.23*vP.z-.16*vP.x);
        float veinA=vein(p*vec2(.046,.021));
        float fracture=vein(p*vec2(.17,.055)+veinA*2.9);
        float grit=vein(p*vec2(.51,.63)+fracture*1.8);
        float shale=vein(p*vec2(.06,.51)+veinA*3.8);
        float trap=veinA*.41+fracture*.36+grit*.23-.5;
        float cover = n.y + vField.x + trap*.74 + .19*(shale-.5);
        float snow = smoothstep(.61,.79,cover);
        float ice = smoothstep(.55,1.,vField.x) * (.38+.56*fracture);
        vec3 stone = bed * (.51+.69*shale+.7*trap) * mix(.59,1.27,level);
        vec3 white = mix(vec3(.86,.924,.975),vec3(.32,.66,.77),ice);
        vec3 base=mix(stone,white*(.89+.19*grit),snow);
        float h=solarDir.y;
        float day=smoothstep(-.162,.054,h), high=smoothstep(.04,.41,h);
        float clearance = vField.z + .36*trap;
        float open = smoothstep(clearance-.35,clearance+.48,h*57.296);
        float dawn = (1.-smoothstep(.014,.154,h));
        vec3 sky = blue*(.073+.39*day+.21*high)*(.49+.45*max(0.,n.y)+.20*level);
        float mu=dot(n,solarDir)+.12*trap;
        float light = clamp(mu,0.,1.);
        vec3 rose=mix(solarTint,vec3(1.,.224,.182),.73*dawn);
        float direct = open*(.79+.82*day+.54*high)*light;
        float rim = pow(1.-clamp(dot(n,normalize(cameraPosition-vP)),0.,1.),3.);
        // Low-angle light diffusing through the crest, even on blue ice.
        float wrap = dawn*smoothstep(-.34,.41,mu)*smoothstep(.59,.98,level);
        vec3 sum = base * (sky * (1.-.21*open*wrap) + rose*direct);
        sum += (.15*rim+.034+.42*wrap)*level*snow*open*rose;
        gl_FragColor=vec4(sum,1.);
        ${ye}`})}function Fe(n,l,d,i,p){let e=n.low?11:17,r=28+e,c=19/28,x=s=>Math.sign(s)*(w(s)*c+720*(Math.max(0,w(s)-28)/e)**3),t=new j({vertexColors:!0,roughness:.92});t.customProgramCacheKey=()=>l,t.onBeforeCompile=s=>{s.uniforms.solarDir={value:n.light.sun},s.vertexShader=`varying vec3 vLocal;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),s.fragmentShader=`varying vec3 vLocal; uniform vec3 solarDir;
`+q+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+p)};let o=Q(n.root,l,t,r*2,r*2,(s,f,h,v)=>{let C=x(h-r),g=x(v-r),_=d(C,g);return[C,_,g,...i(C,_,g).toArray()]},"color");o.receiveShadow=!0;let a=o.geometry.attributes.position,u=s=>{if(w(s)<=19)return r+s/c;let f=28;for(;f<r-1&&x(f+1)<w(s);)f++;return r+Math.sign(s)*(f+(w(s)-x(f))/(x(f+1)-x(f)))};return(s,f)=>{if(w(s)>=x(r)||w(f)>=x(r))return d(s,f);let h=u(s),v=u(f),C=te(h),g=te(v),_=C+(2*r+1)*g,I=_+2*r+1,A=h-C,G=v-g,R=a.getY(_+1),U=a.getY(I);return A+G<=1?(1-A-G)*a.getY(_)+A*R+G*U:(A+G-1)*a.getY(I+1)+(1-A)*U+(1-G)*R}}function P(n,l,d=!0,i={}){let p=new Map,m=new ge,e=new ae(0,1,0);function r(t,o,a,u,s,f,h,v,C=0,g=0,_=0){m.position.set(o,a,u),m.scale.set(s,f,h),C?.isQuaternion?m.quaternion.copy(C):m.rotation.set(_,C,g,"YXZ"),m.updateMatrix(),p.has(t)||p.set(t,[]),p.get(t).push([m.matrix.clone(),new b(v)])}function c(t,o,a,u){let s=new ae(o[0]-t[0],o[1]-t[1],o[2]-t[2]),f=s.length();f&&r("rod",(t[0]+o[0])/2,(t[1]+o[1])/2,(t[2]+o[2])/2,a,f,a,u,new Ce().setFromUnitVectors(e,s.normalize()))}function x(){let t=new j({roughness:.79,...i});for(let[o,a]of p){let u=o==="rod"?new re(1,1,1,n.low?4:6,1,!0):o==="round"?new re(1,1,1,n.low?12:24):o==="leaf"?new me(1,0):o==="dome"?new ve(1,n.low?16:32,n.low?7:12,0,Math.PI*2,0,Math.PI/2):new ue,s=new de(u,t,a.length);s.name=l+" · "+o,a.forEach(([f,h],v)=>{s.setMatrixAt(v,f),s.setColorAt(v,h)}),s.castShadow=d,s.receiveShadow=d,n.root.add(s)}return p.clear(),t}return{put:r,rod:c,finish:x,box:(...t)=>r("box",...t)}}function Ae(n,l,d){let i=new K({uniforms:Se(n.light),side:D,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:Me,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${q}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${ye}`});d.forEach(([p,m,e,r,c,x,t],o)=>{let a=Q(n.root,l,i,10,2,(u,s)=>[p+r*u,m+c*u+t*(s*2-1)*(.28+.72*u)+se(u*7+o)*t*.11,e+x*u,u,2*s-1,9*o+.4]);a.userData.noHorizon=!0})}var{sin:S,cos:V,abs:E,exp:oe,max:ie,min:Ge}=Math;function Ee(n){let l=_e(n.light,5523802,10403061),{low:d}=n;H(n,"Gurja Himal · Dhaulagiri · Tukuche",l,[[280,-6,2770],[290,2.4,2600],[298,3.17,2530],[305,3.77,2410],[307.2,4.39,2360],[309,3.9,2390],[312.3,4.87,2360],[314.5,4.26,2300],[316.9,5.01,2280],[319.2,5.65,2240],[320.5,5.04,2170],[323.5,5.86,2110],[325,5.12,2020],[326.6,5.63,1980],[327.8,6.6,1950],[328.5,6.74,1945],[329.2,7.14,1940],[330.1,7.28,1930],[330.96,7.1,1930],[332.64,5.89,1940],[333.22,5.76,1952],[335.6,4.34,1930],[336.8,4.74,1920],[338.7,5.81,1900],[339.3,5.69,1910],[341.7,4.09,2050],[343.1,4.55,2140],[344.7,4.03,2270],[346.6,3.33,2430],[348.4,3.4,2490],[351.7,2.01,2550],[354,1.8,2620],[358,-7,2680]],d?[1.72,19,.21]:[2.94,30,.21],(i,p,m,e)=>{let r=oe(-(((i-330)/4.7)**2)),c=i+e*(i-330)*.53,x=T(c*1.14,e*5)+.36*T(c*2.57,7*e),t=E(T(c*.41+2*e,1+e))+.29*x,o=S(e*3.11)*(t-.3);return[m*(1-.43*e-.084*o+.045*r*e),y(p,-11,e**1.22)+o*1.85,.46+.16*r-.71*e+.21*x,1-e*1.56,-1.9+10*e+.54*(1-r),e*(2.1*S(i*.24)-.5)]}),H(n,"Nilgiri · Annapurna I · Gangapurna",l,[[-15,-4,2420],[-6,1.57,2220],[1,3.62,2060],[4,4.56,1980],[6.4,5.5,1920],[8.6,6.64,1900],[10,6.22,1880],[11.4,6.66,1860],[13.7,6.07,1840],[15.5,6.59,1770],[19.2,5.94,1800],[21,6.37,1820],[23.7,7.2,1810],[25.8,8.78,1760],[27,9.87,1710],[28.2,10.34,1680],[29.6,10.46,1660],[30.48,10.84,1650],[31.9,10.34,1650],[32.56,10.48,1660],[35.1,9.67,1690],[37,8.19,1710],[39,8.9,1730],[42,8.56,1740],[44,7.67,1810],[48,7.42,1910],[50.7,7.94,1960],[53,7.55,2e3],[55,6.55,2040],[57.8,5.66,2070],[60,5.99,2100],[64,4.13,2180],[68,2.1,2310],[81,-5,2520]],d?[1.83,21,.16]:[3.14,34,.16],(i,p,m,e)=>{let r=S(e*3.14),c=F(i,32,47),x=1-e*1.48,t=T(.38*i+1.32*e,e*3)+.34*T(i*1.66+e,8*e),o=S(37*e+.71*i+t)*r;return[m*(1-.48*e-.058*r*t+.013*o),y(p,-14,e**1.13)+r*.98*t,.49-.82*e+.14*o+.1*T(i*3.2,e*9),x,-1.67+10.1*e+c*.91,1.36*e]}),H(n,"Annapurna South · Hiunchuli",l,[[13,-6,1580],[21,2.62,1510],[24.8,5.14,1430],[27.6,5.43,1370],[31,6.12,1320],[33.8,6.9,1270],[35.92,8.24,1240],[37.44,9.83,1200],[38.8,11.17,1189],[39.23,11.86,1188],[39.97,12.14,1183],[40.4,12.65,1178],[41.08,12.87,1171],[41.72,12.69,1170],[42.69,12.5,1175],[43.67,11.78,1183],[44.72,10.38,1191],[45.4,10.22,1200],[46.85,9.17,1222],[47.73,8.92,1240],[49.68,8.13,1260],[50.55,8.6,1276],[51.63,8.52,1280],[52.41,9.08,1290],[53.45,8.29,1300],[55.5,6.62,1340],[57,5.8,1410],[58.5,4.57,1470],[62.9,2.12,1560],[67,-5,1610]],d?[3.68,31,.145]:[5.5,55,.145],(i,p,m,e)=>{let r=i+4*e+T(i*.28,e*2)*e*.71,c=oe(-(((r-41.2)/(1.24+7.36*e))**2)),x=oe(-(((r-46.5)/2.52)**2)),o=(E(T(r*.72,e*1.6))+.36*T(r*2,4*e)+.22*T(r*4,10*e)-.52)*S(e*3.12)**.64,a=S(34*e+1.12*r)*S(e*Math.PI),u=m*(1-.43*e-.093*o-S(e*3.12)*.12*c+.034*a*x),s=y(p,-15,e**1.19)+o*1.03-x*e,f=.51-.56*e+.33*x-.43*c*F(e,.046,.34)-.23*o+.08*a,h=x*S(Math.PI*e)*F(e,.035,.13),v=S(63*e+r*.89+T(r*2,e*11)*1.53),C=h*oe(-((v*3.2)**2));return[u+C*14-h*v*4,s-.19*C,f+.41*C-.16*h*v,.94-1.15*e-.23*C,-1.2+10*e+F(i,43,52)*.6+C*2.4,-1.64*e]}),H(n,"Machapuchare · split fin",l,[[53,-5,1910],[57,2.98,1890],[60,4.71,1840],[62.8,4.82,1770],[64.2,5.21,1710],[65.5,6.12,1660],[66.65,7.55,1642],[66.95,7.1,1637],[67.45,7.74,1630],[68.01,6.83,1637],[69.62,5.42,1660],[73,4.91,1780],[76.5,4.26,1900],[78.3,3.91,2120],[81,3.1,2280],[83,2.11,2410],[87,.72,2490],[91,-4,2490]],d?[1.91,19,.13]:[3.23,31,.13],(i,p,m,e)=>{let r=S(e*3.14)*T(i*.74-3*e,3*e);return[m*(1-.43*e-.043*r),y(p,-12,e)+r*1.21,.31-e*.91-.33*r,.84-e,-.93+9*e,2.9*e]}),Ae(n,"Westerly · banners of summit snow",[[...B(330,1926,7.23),127,13,7,17],[...B(30.48,1648,10.77),140,12,3,23],[...B(40.8,1167,12.78),83,8,-2,12],[...B(42.4,1170,12.49),79,4,-5,9],[...B(52.4,1287,9.07),93,7,4,13],[...B(67.5,1628,7.69),72,8,18,14]])}function Ie(n){[[[-96,-5],[-76,3.14],[-55,2.22],[-34,2.45],[-28,1.19],[-17,.98],[-9,.14],[-5,2.13],[8,4.12],[19,2.47],[25,3.68],[34,2.66],[41,3.61],[56,2.33],[67,2.57],[74,3.72],[81,2.91],[85,1.51],[89,.13],[92,-.88],[95,-.52],[98,.54],[100,1.16],[102,.66],[104,.8],[107,1.52],[109,.62],[111,-.14],[113,-.41],[115,-.4],[116,-.63],[117,-1.13],[119,-1.41],[121,-2.03],[123,-2.52],[125,-3.49],[128,-4.27],[131,-4.62],[135,-5.84],[139,-6.41],[144,-5.9],[153,-2.22],[173,-.49],[195,.13],[210,1.22],[224,2.17],[240,1.54],[254,1.11],[275,2.52],[293,-5]],[[-126,-5],[-106,1.42],[-85,.74],[-62,2.55],[-39,-1.21],[-30,-2],[-11,-3.38],[-4,-1.13],[8,.44],[18,1.77],[27,-.8],[41,1.38],[49,.12],[66,-1.15],[81,1.83],[101,-3.2],[111,-1.36],[117,-3.64],[123,-4.09],[131,-6.2],[139,-8.16],[152,-4.5],[170,-2.3],[199,-1.78],[214,.81],[237,-1.34],[255,-4.1]],[[-136,-7],[-105,.23],[-78,-2.32],[-54,-.42],[-36,-2.23],[-12,-6.81],[2,-4.96],[20,-2.04],[38,-4.31],[50,-2.76],[62,-.94],[76,-3.11],[84,-5.16],[94,-7.11],[104,-9.42],[113,-6.89],[120,-7.85],[128,-9.22],[136,-11.87],[152,-6.27],[170,-3.02],[180,-4.61],[211,-2.11],[239,-5.18],[256,-9.3]]].forEach((d,i)=>{let p=[2160,1090,488][i],m=[7566990,4740458,2375491][i],e=new he({color:m,side:D});e.onBeforeCompile=c=>{c.vertexShader=`attribute vec3 field; varying vec3 relief; varying vec3 vHill;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
relief=field;vHill=position;`),c.fragmentShader=`varying vec3 relief; varying vec3 vHill;
`+q+c.fragmentShader.replace("#include <color_fragment>",`
        float trees=vein(vHill.xz*.29)+.35*vein(vHill.xz*1.5);
        diffuseColor.rgb*=.74+.22*trees+.16*relief.x;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.36,.49),.34*relief.y);
      `)};let r=d.map(([c,x])=>[c,x,p*(1+.11*S(c*.091+2*i))]);H(n,["Middle Hills · SE pass","Modi Khola · cloud shelf","Ghorepani · forested saddle"][i],e,r,n.low?[.72,5,.17]:[1.18,10,.17],(c,x,t,o)=>{let a=S(o*3.13)*T(.14*c+o*2+i,o*1.8);return[t*(1-.71*o-.093*a),y(x,-30,o**1.31)+a*1.64,a,F(o,.02,.41),0,o*3*V(c*.21)]})})}function Ue(n){let l=new K({transparent:!0,side:D,forceSinglePass:!0,depthWrite:!1,fog:!0,uniforms:{...J.clone($.fog),sunDir:{value:n.light.sun},phase:n.light.clock},vertexShader:`
      #include <fog_pars_vertex>
      varying vec3 pos;
      void main(){
        pos=position;
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 sunDir;
      uniform float phase;
      varying vec3 pos;
      ${q}
      void main(){
        vec2 p=pos.xz*vec2(.008,.014)-vec2(phase*.012,phase*.003);
        float wave=vein(p)*.53+vein(p*3.2)*.28+vein(p*9.4)*.19;
        float day=smoothstep(-.17,.06,sunDir.y);
        float gold=pow(max(dot(normalize(pos),sunDir),0.),6.)*(1.-smoothstep(.015,.29,sunDir.y));
        vec3 color=mix(vec3(.055,.09,.19),vec3(.46,.58,.88),day);
        color+=day*gold*vec3(.62,.21,.032);
        float d=length(pos.xz);
        float a=smoothstep(180.,580.,d)*(1.-smoothstep(1360.,2010.,d));
        gl_FragColor=vec4(color*(.59+wave),.77*a*smoothstep(.21,.72,wave));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),d=Q(n.root,"Morning veils below the Deurali saddle",l,n.low?59:98,n.low?17:28,(i,p)=>{let[m,,e]=B(360*i,160+p*1940,0);return[m,-42-26*p+T(m*.006,e*.007)*16+T(m*.018,e*.016)*7,e,i,p,0]});d.userData.noHorizon=!0}function Ne(n){let l=(p,m)=>ie(0,p-5.43,-p-13.98,E(m)-15.13);return Fe(n,"Poon Hill · frost and flagstone",(p,m)=>{let e=l(p,m),r=F(e,.33,8),c=.074*T(.23*p,.21*m)+.028*T(.82*p,.68*m)+.008*m-.01*p,x=Ge(.53,.18+.28*F(p,-6,13)+.15*F(m,6,27)),t=2.3*T(.15*p,.12*m)+1.2*T(.43*p,.45*m),o=c-r*(x*e-t)-.21*ie(0,e-18),a=F(-p,12,14)*(1-F(-p,21,25))*(1-F(E(m),12,16));return y(o,-.18,a)},(p,m,e)=>{let r=E(p+4+.92*S(e*.37)),c=F(r+1.6*T(p*.32,e*.25),2,8);return new b(11968650).lerp(new b(8480830),c).lerp(new b(4015158),F(l(p,e),.4,9)).multiplyScalar(.91+.18*T(p*.56,e*.7))},`
    vec2 p=vLocal.xz;
    float scatter=vein(p*2.35)+.34*vein(p*13.4);
    vec2 stones=p*vec2(1.5,2.49)+.048*vec2(scatter,vein(p*5.));
    stones.x+=floor(stones.y)*.48;
    float grey=grain(floor(stones));
    vec2 edge=min(fract(stones),1.-fract(stones));
    float joint=1.-smoothstep(.006,.055,min(edge.x,edge.y*.64));
    float path=1.-smoothstep(1.1,1.8,abs(p.x+4.+sin(p.y*.37)*.92)+.17*scatter);
    vec3 slab=mix(vec3(.18,.16,.15),vec3(.41,.365,.32),grey)*(.95-.47*joint);
    diffuseColor.rgb=mix(diffuseColor.rgb,slab,path);
    diffuseColor.rgb*=.66+.42*scatter+.21*grain(floor(p*111.));
    diffuseColor.rgb+=.24*vec3(.84,.91,1.)*smoothstep(.89,1.21,scatter)*(1.-path);
  `)}function ke(n){let l=P(n,"Poon Hill · observation tower"),d=2182480,i=4423296,p=7693137,m=12608566,e=-17.52,r=7.28;for(let t of[-1,1])for(let o of[-1,1]){let a=e+t*2.14,u=r+o*2.14;l.box(a,.11,u,.52,.71,.52,7959145),l.box(a,4.35,u,.17,8.52,.17,d);for(let s=0;s<2;s++){let f=.36+2.72*s;l.rod([a,f,u],[e-t*2.14,f+2.64,u],.052,i),l.rod([a,f,u],[a,f+2.64,r-o*2.14],.052,i),o===1&&l.box(a,f+2.65,r,.143,.164,4.41,d),t===1&&l.box(e,f+2.65,u,4.41,.164,.143,d)}}for(let t=0;t<32;t++){let o=t<16?1:-1,a=e+(t<16?.76:-.76),u=r+o*(t%16*.219-1.65);l.box(a,.213+t*.172,u,1.2,.091,.247,p),t%3===0&&l.box(a+.53,.695+t*.172,u,.052,.95,.052,i)}for(let t of[-1,1]){for(let o of[-1,1]){let a=e+.76*o+t*.55;l.rod([a,o===1?1.14:3.89,r-1.74*o],[a,o===1?3.8:6.57,r+1.74*o],.04,i)}l.box(e+t*2.33,6.27,r,.075,.105,4.72,m),l.box(e,6.27,r+t*2.33,4.72,.105,.075,m);for(let o=-7;o<=7;o++)l.box(e+t*2.33,5.84,r+o*.303,.046,.81,.046,i),l.box(e+o*.303,5.84,r+t*2.33,.046,.81,.046,i);for(let o=0;o<14;o++)l.box(e+o*.421-2.739,8.49,r+t*1.47,.425,.141,3.13,o%2?3165777:3758429,0,0,t*.27);l.box(e,8.07,r+t*2.97,6.17,.19,.13,m)}l.box(e,8.96,r,6.05,.136,.16,6453880),l.box(e,5.5,r,5.04,.27,5.04,4278857),l.box(e+.76,2.8,r+2.02,2.76,.18,.66,p),l.finish();let c=P(n,"Tea kitchen · plank counter"),x=P(n,"Kettles · handles",!0,{metalness:.38,roughness:.43});c.box(-17.1,1.02,-3.3,4.2,2.51,5.16,8348232);for(let t=0;t<23;t++)c.box(-14.97,1.06,-5.74+t*.223,.14,2.37,.209,t%2?9267020:7951418);c.box(-14.86,1.47,-3.2,.1,1.16,3.63,2433830),c.box(-14.66,.91,-3.18,.66,.122,3.95,11436115);for(let t=-1;t<=1;t++)c.box(-14.73,1.55,-3.18+t*1.83,.19,1.38,.11,8536098);for(let t=0;t<21;t++)c.box(-16.89,2.53,-6.1+t*.28,5.69,.142,.285,t%2?4812910:3760996,0,-.107);for(let t=0;t<3;t++){let o=-4.07+t*.83;x.put("round",-14.51,1.12,o,.167,.305,.167,12096611),x.put("dome",-14.51,1.27,o,.18,.059,.18,8348223),x.rod([-14.47,1.09,o+.11],[-14.43,1.27,o+.31],.041,12558450);for(let a=0;a<7;a++){let u=s=>[-14.51+.16*V(s*Math.PI/7),1.22+.237*S(s*Math.PI/7),o];x.rod(u(a),u(a+1),.014,5064515)}}for(let t=0;t<16;t++)c.put("round",-14.67,.09+.127*Math.floor(t/4),-5.44+t%4*.127,.066,.6,.066,7226416,0,Math.PI/2);c.finish(),x.finish()}function Oe(n,l){let d=P(n,"Juniper posts · five colour lungta"),i=[[5.94,3.74,9.02],[5.98,3.68,13.9],[3.5,2.76,15.25],[-7.2,3.34,15.41],[-15.36,7.79,5.14],[-13.7,3.26,-10.1],[-5.6,3.05,-15.34],[5.94,3.71,-14.54]];i.forEach(([o,a,u],s)=>{if(s===4)return;let f=l(o,u);d.rod([o,f-.17,u],[o,a+.133,u],.057,8740672),d.put("round",o,a-.044,u,.071,.106,.071,11492409);for(let h=0;h<4;h++)d.put("leaf",o+.19*V(h*1.74),f+.072,u+.176*S(h*1.74),.156,.16,.24,7760218,h)});let p=new j({side:D,flatShading:!0,roughness:.97});p.onBeforeCompile=o=>{o.uniforms.freeTime=n.light.clock,o.vertexShader=`attribute vec3 field; varying vec3 pattern; uniform float freeTime;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      pattern=field;
      float w=field.y, t=freeTime, phase=position.z*1.78+position.x*.79;
      float snap=sin(t*4.25+w*4.1+phase)+.26*sin(t*8.06+phase*2.7+w*5.1);
      transformed.x+=w*(.118+.09*snap);
      transformed.z+=w*.056*cos(phase+t*2.76);
      transformed.y+=w*(.04+.055*snap+.042*sin(t*1.06+phase));
    `),o.fragmentShader=`varying vec3 pattern;
`+o.fragmentShader.replace("#include <color_fragment>",`
      float k=mod(floor(pattern.z+.5),5.);
      vec3 cloth=k<.5?vec3(.018,.107,.55):k<1.5?vec3(.9,.81,.63):k<2.5?vec3(.75,.042,.022):k<3.5?vec3(.018,.35,.145):vec3(1.,.5,.021);
      vec2 uv=pattern.xy;
      float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
      float ring=abs(length(uv-.5)-.194);
      float ink=1.-smoothstep(.01,.032,min(ring,abs(edge-.075)));
      ink+=.49*step(.64,fract(uv.y*19.))*step(.12,edge);
      float fade=.12+.09*sin(pattern.z*7.81)+.24*smoothstep(.77,1.,uv.y);
      float weave=sin(uv.x*238.)*sin(uv.y*312.)*(1.-smoothstep(.004,.02,length(fwidth(uv))));
      cloth=mix(cloth,vec3(.72,.618,.44),fade)*(.96+.09*weave);
      diffuseColor.rgb=mix(cloth,vec3(.067,.041,.038),ink*.36);
    `)};let m=[],e=[],r=[];function c(o,a,u,s=0){let f=i[o],h=i[a],v=Math.ceil(Math.hypot(h[0]-f[0],h[2]-f[2])/.38),C=g=>[y(f[0],h[0],g),y(f[1],h[1],g)-s-4*u*g*(1-g),y(f[2],h[2],g)];for(let g=0;g<v;g++){d.rod(C(g/v),C((g+1)/v),.011,6507842);let _=m.length/3,I=.45-.1*n.random(),A=n.low?3:6,G=n.low?3:4,R=G+1,U=2.37*g+o,ce=h[0]-f[0],pe=h[2]-f[2],le=Math.hypot(ce,pe);for(let W=0;W<=A;W++)for(let N=0;N<=G;N++){let z=N/G,be=(g+.054+.866*z)/v,[Re,Le,De]=C(be),L=W/A,xe=L*(.033*S(z*8.4+U+L*2.6)+.014*S(z*15-L*4+g)),we=.047*L**5*ie(0,T(U+N*7,3.2));m.push(Re-pe*xe/le,Le-L*I+we+.021*L*S(U+z*4),De+ce*xe/le),e.push(z,L,g+o);let k=_+W*R+N;N<G&&W<A&&r.push(k,k+R,k+1,k+1,k+R,k+R+1)}}}c(0,1,.44),c(1,2,.29),c(2,3,.42),c(3,4,1.19),c(4,5,1.21),c(5,6,.57),c(6,7,.55),c(4,3,.8,.95);let x=new Z;x.setAttribute("position",new ne(m,3)),x.setAttribute("field",new ne(e,3)),x.setIndex(r),x.computeVertexNormals();let t=new Y(x,p);t.name="Lungta · cloth in the ridge wind",t.receiveShadow=!0,t.castShadow=!0,n.root.add(t),d.finish()}function He(n,l){let{random:d}=n,i=P(n,"Rhododendron · winter canopy"),p=[3228723,3753266,5333058,4217412,4870711];for(let e=0;e<(n.low?73:126);e++){let r=d()*360,c=18+d()*31,x=c*S(r*O),t=-c*V(r*O);if(x<0&&E(t)<14&&x>-30)continue;let o=l(x,t),a=2.5+d()*3.7;if(!(o+a*1.48>Ge(.12,-.048*c))){i.rod([x,o-.84,t],[x+.3,o+a*.66,t-.47],.142,4929062);for(let u=0;u<5;u++){let s=u*2.49+r,f=x+.32*a*V(s),h=t+.33*a*S(s),v=o+a*(.72+.35*d());i.rod([x,o+a*.32,t],[f,v,h],.086,6047282),i.put("leaf",f,v,h,a*.33,a*.28,a*.36,p[(e+u)%5],s,.3*S(s))}}}for(let e=0;e<(n.low?89:158);e++){let r=e%4,c=d()*2.6,x=r===0?5.2+c:r===1?-13.5-c:d()*19-13,t=r<2?d()*30-15:(14.86+c)*(r===2?1:-1),o=l(x,t);if(x<-13&&E(t)<10)continue;let a=d()*.37+.11;if(i.put("leaf",x,o,t,a,a*.65,a*.87,8417637,e,.17),e%2===0)for(let u=0;u<5;u++){let s=e+u*1.68;i.put("leaf",x+.17*V(s),o+a*.78,t+.156*S(s),.042,.29,.034,u%2?13605201:10580802,s,.63*S(s))}}i.finish();let m=P(n,"Trailhead · timber bench");for(let e of[-8.74,1.05]){let r=l(e,-15.01);for(let c of[-.27,0,.27])m.box(e,r+.43,-15.01+c,2.61,.116,.24,8410420);for(let c of[-1,1])m.box(e+c,r+.11,-15.01,.19,.63,.69,4277569)}m.finish()}function Be(n){Ee(n),Ie(n),Ue(n);let l=Ne(n);return ke(n),Oe(n,l),He(n,l),{height:l,offset:-5.6,photo:{x:-9.7,z:.9,az:37.4,pitch:5.5,title:"안나푸르나 남봉 · 눈보라의 첫빛",first:!0}}}worldResult=Be(worldContext);worldResult.schedule={dawn:1798764805201,rise:1798766245201,contact:1798766245201,full:1798766433390,end:1798766893849};
return worldResult}
