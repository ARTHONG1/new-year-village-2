/*gornergrat*/export function build(worldContext){let worldResult;
var re=_("BoxGeometry");var K=_("BufferAttribute"),ne=_("BufferGeometry");var E=_("Color");var $=_("CylinderGeometry");var q=_("DoubleSide");var ae=_("IcosahedronGeometry");var se=_("InstancedMesh");var ce=_("MathUtils");var ie=_("Mesh");var V=_("MeshStandardMaterial");var pe=_("Object3D");var le=_("Quaternion");var J=_("ShaderMaterial");var xe=_("SphereGeometry");var ue=_("UniformsLib"),me=_("UniformsUtils");var ee=_("Vector3");function _(t){return worldContext.T[t]}var N=Math.PI/180,{lerp:G,smoothstep:A}=ce,{sin:te,cos:ve,floor:Q,abs:I}=Math,j=(t,d)=>{let x=Math.imul(t,1597334677)^Math.imul(d,3812015801);return x=Math.imul(x^x>>>15,2246822519),((x^x>>>13)>>>0)/2147483648-1};function T(t,d){let x=Q(t),s=Q(d),o=t-x,c=d-s;return o*=o*(3-2*o),c*=c*(3-2*c),G(G(j(x,s),j(x+1,s),o),G(j(x,s+1),j(x+1,s+1),o),c)}function k(t,d,x){return[d*te(t*N),1.65+d*Math.tan(x*N),-d*ve(t*N)]}function U(t,d,x,s,o,c,l="field"){let e=(s+1)*(o+1),r=new Float32Array(3*e),n=new Float32Array(3*e),p=new(e>65535?Uint32Array:Uint16Array)(6*s*o);for(let h=0,i=0,m=0;h<=o;h++)for(let f=0;f<=s;f++,i++){let g=c(f/s,h/o,f,h);for(let S=0;S<3;S++)r[i*3+S]=g[S],n[i*3+S]=g[S+3];if(f===s||h===o)continue;let C=i+s+1;p[m++]=i,p[m++]=C,p[m++]=i+1,p[m++]=i+1,p[m++]=C,p[m++]=C+1}let a=new ne;a.setAttribute("position",new K(r,3)),a.setAttribute(l,new K(n,3)),a.setIndex(new K(p,1)),a.computeVertexNormals();let u=new ie(a,x);return u.name=d,t.add(u),u}function X(t,d,x,s,[o,c,l],e){let r=[];for(let n=1;n<s.length;n++){let[p,a,u]=s[n-1],[h,i,m]=s[n],f=Math.ceil((h-p)*o);for(let g=0;g<f;g++){let C=g/f,S=G(p,h,C),F=te(Math.PI*C)*l*(T(S*1.7,8)+.49*T(S*5.9,3)+.24*T(S*11,6));r.push([S,G(a,i,C)+F,G(u,m,C)])}}return r.push(s[s.length-1]),U(t.root,d,x,r.length-1,c+2,(n,p,a,u)=>{let[h,i,m]=r[a],f=Math.max(0,(u-2)/c),[g,C,S,F,B,y=0]=e(h,i,m,f);return u<2&&(g+=(2-u)*m*.13,C-=u?5:30),[...k(h+y,g,C),S,F,B]})}var oe=`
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
`,fe=t=>({...me.clone(ue.fog),solarDir:{value:t.sun},solarTint:t.solarRGB,freeTime:t.clock}),he=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,ge=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Ce(t,d,x){return new J({name:"Wind slab · blue ice · exposed ribs",side:q,fog:!0,uniforms:{...fe(t),bed:{value:new E(d)},blue:{value:new E(x)}},vertexShader:he,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 solarDir, solarTint, bed, blue;
      varying vec3 vField, vP, vN;
      ${oe}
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
        ${ge}`})}function Se(t,d,x,s,o){let l=t.low?11:17,e=28+l,r=19/28,n=i=>Math.sign(i)*(I(i)*r+720*(Math.max(0,I(i)-28)/l)**3),p=new V({vertexColors:!0,roughness:.92});p.customProgramCacheKey=()=>d,p.onBeforeCompile=i=>{i.uniforms.solarDir={value:t.light.sun},i.vertexShader=`varying vec3 vLocal;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),i.fragmentShader=`varying vec3 vLocal; uniform vec3 solarDir;
`+oe+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o)};let a=U(t.root,d,p,e*2,e*2,(i,m,f,g)=>{let C=n(f-e),S=n(g-e),F=x(C,S);return[C,F,S,...s(C,F,S).toArray()]},"color");a.receiveShadow=!0;let u=a.geometry.attributes.position,h=i=>{if(I(i)<=19)return e+i/r;let m=28;for(;m<e-1&&n(m+1)<I(i);)m++;return e+Math.sign(i)*(m+(I(i)-n(m))/(n(m+1)-n(m)))};return(i,m)=>{if(I(i)>=n(e)||I(m)>=n(e))return x(i,m);let f=h(i),g=h(m),C=Q(f),S=Q(g),F=C+(2*e+1)*S,B=F+2*e+1,y=f-C,v=g-S,L=u.getY(F+1),w=u.getY(B);return y+v<=1?(1-y-v)*u.getY(F)+y*L+v*w:(y+v-1)*u.getY(B+1)+(1-y)*w+(1-v)*L}}function P(t,d,x=!0,s={}){let o=new Map,c=new pe,l=new ee(0,1,0);function e(p,a,u,h,i,m,f,g,C=0,S=0,F=0){c.position.set(a,u,h),c.scale.set(i,m,f),C?.isQuaternion?c.quaternion.copy(C):c.rotation.set(F,C,S,"YXZ"),c.updateMatrix(),o.has(p)||o.set(p,[]),o.get(p).push([c.matrix.clone(),new E(g)])}function r(p,a,u,h){let i=new ee(a[0]-p[0],a[1]-p[1],a[2]-p[2]),m=i.length();m&&e("rod",(p[0]+a[0])/2,(p[1]+a[1])/2,(p[2]+a[2])/2,u,m,u,h,new le().setFromUnitVectors(l,i.normalize()))}function n(){let p=new V({roughness:.79,...s});for(let[a,u]of o){let h=a==="rod"?new $(1,1,1,t.low?4:6,1,!0):a==="round"?new $(1,1,1,t.low?12:24):a==="leaf"?new ae(1,0):a==="dome"?new xe(1,t.low?16:32,t.low?7:12,0,Math.PI*2,0,Math.PI/2):new re,i=new se(h,p,u.length);i.name=d+" · "+a,u.forEach(([m,f],g)=>{i.setMatrixAt(g,m),i.setColorAt(g,f)}),i.castShadow=x,i.receiveShadow=x,t.root.add(i)}return o.clear(),p}return{put:e,rod:r,finish:n,box:(...p)=>e("box",...p)}}function Te(t,d,x){let s=new J({uniforms:fe(t.light),side:q,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:he,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${oe}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${ge}`});x.forEach(([o,c,l,e,r,n,p],a)=>{let u=U(t.root,d,s,10,2,(h,i)=>[o+e*h,c+r*h+p*(i*2-1)*(.28+.72*h)+te(h*7+a)*p*.11,l+n*h,h,2*i-1,9*a+.4]);u.userData.noHorizon=!0})}var{sin:M,cos:R,abs:D,max:H,min:O,exp:b}=Math;function Re(t,d){let{low:x}=t;X(t,"Nordend · Dufourspitze · Lyskamm",d,[[86,-5,1780],[92,3.9,1800],[102,3.6,1860],[109,3.72,1840],[111,3.8,1760],[113,4.14,1590],[115,6.18,1600],[116.4,7.61,1540],[117.9,7.82,1515],[119,8.55,1500],[120.8,9,1492],[122.1,9.42,1470],[123.4,9.83,1445],[124.32,10.48,1450],[124.8,10.19,1460],[125.9,9.63,1464],[126.8,9.72,1470],[127.8,10.05,1473],[128.64,10.54,1478],[129.16,10.21,1478],[129.72,9.65,1500],[131.2,9.23,1530],[131.76,8.9,1540],[133,8.39,1565],[134,7.72,1600],[135,7.31,1670],[136.4,7.66,1730],[138.7,7.01,1770],[140.1,7.26,1810],[141.8,6.73,1700],[143.5,7.17,1610],[145,8.13,1510],[147.3,9.59,1450],[149.36,10.32,1410],[151.6,9.68,1390],[154,10.14,1330],[157.2,9.08,1325],[161,7.85,1360],[164.3,7.4,1360],[167,6.3,1440],[171,1,1450],[177,-7,1520]],x?[2.7,27,.18]:[4.2,46,.18],(o,c,l,e)=>{let r=b(-(((o-135)/6.3)**2))+.85*b(-(((o-117)/8)**2)),n=o+2.3*M(o*.38)*e+.34*T(o*.55,e*6),a=(D(T(n*.47,1+e*1.5))+.41*D(T(n*1.26,e*3))+.14*T(n*3.6,e*8)-.54)*(1-.52*r)*M(e*3.08)**.64,u=.044*M(e*30+l*.01)*r*M(e*3.14),h=l*(1-.52*e-.074*a+u),i=G(c,-18,e**1.22)-1.7*a-1.07*r*e,m=.46+r*.3+u*2.6-.51*A(e,.24,.64)-.47*a;return[h,i,m,1.04-1.61*e,-1.4+e*11+r*.53,1.3*e*M(o*.25)]}),X(t,"Castor · Pollux · Breithorn",d,[[151,-9,1360],[158,4.65,1370],[163,7.63,1280],[168,7.45,1270],[173.5,9.12,1190],[177,7.99,1150],[180,8.42,1100],[182.4,9.5,1070],[186.2,7.77,1020],[190.2,8.25,1010],[194,10.18,990],[196.8,9.78,995],[199.4,10.34,1e3],[202.7,9.95,1005],[206.2,10.64,986],[209,10.6,975],[211.4,10.88,977],[214,10.3,970],[217,8.76,990],[221,7.65,1020],[225,6.87,1070],[228,7.44,1130],[230,6.89,1160],[233,4.64,1180],[239,3.67,1450],[248,-3,1430]],x?[1,16,.25]:[1.65,23,.25],(o,c,l,e)=>{let r=T(.29*o+M(5*e)*.46,4*e)+.32*T(.94*o,e*4),n=M(3.14*e)*r;return[l*(1-.58*e+n*.073),G(c,-23,e**1.28)+n,.45+.1*r-.32*e,1-e*1.5,-1.27+10*e,2*e]}),X(t,"Mattertal · Weisshorn · Dom · Findel",d,[[205,-6,1970],[222,4,1800],[235,3.6,1660],[244,3.98,1700],[252,3.23,1970],[260,2.5,2120],[268,1.36,2400],[277,3.2,2070],[284,3.89,1950],[292,5.41,1810],[296,4.14,1740],[301,5.12,1730],[307,4.62,1860],[314,5.55,2010],[317,4.54,2100],[323,4.2,2090],[330,4.36,2180],[334,4.5,2150],[338.2,5.54,2060],[343,4.6,2240],[352,1.24,2440],[360,1.6,2250],[368,2.1,2100],[374,3.59,2030],[382,5.44,1970],[384.8,6,1950],[390,4.73,1900],[396,4.3,1840],[405,2.4,1750],[410,2.47,1780],[417,5.72,1640],[420,6.4,1690],[422,4.93,1710],[425,6.01,1680],[429,6.15,1640],[431,5.1,1590],[437,3.27,1600],[443,5.62,1510],[447,5.05,1440],[449,4,1440],[451,4.56,1430],[454,3.94,1470],[468,3.69,1480],[478,-8,1490]],x?[.94,10,.38]:[1.52,15,.38],(o,c,l,e)=>{let r=T(.33*o+e*.34,3*e)+.44*T(o*.98,5*e);return[l*(1-.69*e+.1*M(e*3.14)*r),G(c,-24,e**1.27)+r*e*2,.41-e*.51+.12*r,.71-e,-.94+9*e,3*e*R(o*.13)]})}function be(t,d){let x=[[8.04,-.17,.03,.16,4],[7.97,-.41,-.05,.24,10],[7.65,-.68,.12,.4,18],[7.14,-.88,.38,.91,31],[6.39,-1.32,.67,1.26,45],[6.02,-1.43,.75,1.32,47],[5.22,-1.89,1.31,1.94,70],[4.68,-2.18,1.55,2.58,79],[4.4,-2.41,1.94,2.84,92],[3.99,-2.79,2.14,3.17,106],[3.86,-2.96,2.51,3.68,119],[3.61,-3.35,2.73,3.82,129],[2.8,-4.32,3.19,4.79,160],[2,-5.53,3.71,5.77,183],[1.7,-6.31,4,6.09,200],[.18,-7.76,4.44,7.74,247],[-1.41,-9,5.02,9.61,298],[-4.5,-12.6,6.45,13,341],[-11,-17,7,16,383]],s=t.low?66:105,o=t.low?60:99,c=12;U(t.root,"Matterhorn · east wall & Hörnligrat",d,s+c,o,(l,e,r)=>{let n=r>s?1-(r-s)/c:r/s,p=e*(x.length-1),a=O(Math.floor(p),x.length-2),[u,h,i,m,f]=x[a].map((Ge,Be)=>G(Ge,x[a+1][Be],p-a)),g=n<=2/3,C=g?n*1.5:(1-n)*3,S=G(g?h:m,i,C),F=M(C*3.14)*O(1,e*7),B=T(S*2+u*.79,u*.35)+T(5*S+u,3*u)*.34,y=T(S*10,e*43),v=u-.19*S+.061*y+.084*B,L=b(-(((v-5.94)/.11)**2))+.83*b(-(((v-3.86)/.15)**2)),w=S+.31*u+.085*B,W=b(-((T(w*1.4,e*3)*5)**2))*A(e,.09,.36),Z=1350-f*C+(g?21:-6)*(1-C)+F*(19*B+3.4*y+11*W-12*L),z=r>s?M(n*Math.PI)*O(1,e*6):0,Fe=Z+z*(115+e*490),_e=.11*M(u*13-S*1.72)+.057*y,Y=O(1,e*8),ye=265.65+S+Y*(.086*y+.052*B),Ae=(g?.22:.11)+.29*(1-Y)+.32*A(e,.59,.86)+_e-.16*B+F*(.38*L+.44*W-.15*b(-(((v-5.72)/.11)**2)));return[...k(ye,Fe,u+.074*Y*y-z*.62),Ae,1-.96*e,-1.15+e*e*8.4+(g?0:.74)]})}function Le(t,d){function x(s,o,c){let l=o.length>5;U(t.root,s,d,c,(t.low?57:96)+(l?t.low?12:19:0),(e,r)=>{let n=r*(o.length-1),p=O(Math.floor(n),o.length-2),[a,u,h,i,m]=o[p].map((Z,z)=>G(Z,o[p+1][z],n-p)),f=e*2-1,g=R(m*N),C=M(m*N),S=f+.045*M(21*r)+.023*T(r*18,3),F=D(T(S*1.2+r,58*r+S)+.36*T(S*12,r*109)),B=b(-(((D(S+.19)-.46)/.048)**2))+.48*A(D(f),.7,1),y=18*r-.36*f*f+.18*T(5*f,r*24)+.17*M(r*26),v=(1-A(r,.34,.72))*(1-A(D(f),.58,.95)),L=v*b(-((M(Math.PI*y)*2.7)**2)),w=v*b(-((M(Math.PI*(y-.19))*2.4)**2)),W=6*F+3*T(e*16,r*32)+10*L-4*w;return[a+f*i*g,u-13*f*f-W+B*3,h+f*i*C,.72+.34*F-.9*B+.52*L-.28*w,.39*(1-r)+.25*w,4+9*r+5*L]})}x("Grenzgletscher · icefall",[[1020,126,1110,112,0],[898,34,925,108,-22],[742,-11,700,103,-50],[577,-46,558,111,-69],[310,-62,442,103,-78],[46,-69,410,106,-87],[-302,-78,390,86,-82],[-580,-104,319,46,-65],[-911,-155,151,4,-49]],t.low?25:39),x("Gorner · upper ice",[[1268,67,503,101,-68],[961,16,394,90,-76],[704,-44,374,81,-89],[486,-55,389,65,-98],[247,-74,416,22,-108]],t.low?14:25)}function De(t){return Se(t,"Sastrugi · packed traverse",(s,o)=>{let c=H(0,D(o)-15.5),l=H(0,s-6.25,-s-15.4),e=.044*M(.41*s+.28*o)+.036*T(s*.48,o*.8)-.002*o,r=A(H(l,c),0,9),n=A(-s,14,22)*A(-o,13,22)*(1-A(-s,51,70))*(1-A(-o,44,63)),p=3.9*T(s*.115,o*.116)+1.55*T(.32*s,o*.44);return G(e-.11*l-(.57*c+.15*l)*r+r*p,-8.5,n)},(s,o,c)=>{let l=A(H(D(c)-14,s-5,-s-14),0,7),e=A(T(.39*s,.09*c)+T(.8*s,.71*c)*.36,-.39,.76);return new E(14937594).lerp(new E(5395556),l*e).multiplyScalar(.96+.054*T(s*.79,c*.156)-.09*b(-(((c+.21*s)*.35)**2)))},`
    vec2 p=vLocal.xz;
    float brushed=vein(p*vec2(1.6,4.3)+vein(p*1.7)*2.8);
    float speck=grain(floor(p*136.));
    vec2 stepUV=vec2((p.x+4.)*1.71,p.y+.21*p.x-.16*sin(p.x));
    float heel=floor(stepUV.x);
    vec2 shoe=vec2((fract(stepUV.x)-.5)*1.96, (stepUV.y-.127*cos(heel*3.14159))*5.7);
    float printMask=(1.-smoothstep(.34,.51,length(shoe)))*(1.-smoothstep(5.,12.,abs(heel)));
    float sole=.24+.19*step(.34,fract(shoe.x*6.1));
    diffuseColor.rgb *= .91+.12*brushed+.085*speck-printMask*sole;
    diffuseColor.rgb += vec3(.76,.9,1.)*smoothstep(.985,1.,speck)*smoothstep(-.02,.1,solarDir.y);
  `)}function we(t){let d=P(t,"Kulm · masonry"),x=P(t,"Observatory · shutters",!0,{roughness:.41,metalness:.44}),s=P(t,"Kulm · window light",!1),o=-.7,c=R(o),l=M(o),e=(n,p,a)=>[-33+c*n+l*a,p,-29-l*n+c*a],r=(n,p,a,u,h,i,m)=>d.box(...e(n,p,a),u,h,i,m,o);r(0,-9,0,15,6,32,5920597),r(0,-2,0,10,12.5,25,8549478);for(let n=0;n<5;n++){r(.02,-6.7+2.63*n,0,10.45,.24,24.6,11642263);for(let p=-4;p<=4;p++){let a=p*2.28,u=-5.56+2.62*n;r(5.06,u,a,.16,1.84,1.22,3946290),s.box(...e(5.16,u,a),.1,1.54,.84,(p+n*7)%3?2504002:16761718,o),r(5.23,u-.88,a,.38,.13,1.41,15066587),t.low||r(5.24,u,a,.1,1.56,.057,9601899)}}r(0,4.25,0,11.55,.49,26,4670794),r(0,4.56,0,11.51,.25,26,15988478);for(let n of[-1,1]){let p=12.48*n,a=n===1?7.64:7.1,u=e(.5,0,p),h=u[0],i=u[2];d.put("round",h,(a-12)/2,i,4.02,a+12,4.02,9865080);for(let m=0;m<6;m++){let f=a-.6-m*2.62;d.put("round",h,f,i,4.17,.18,4.17,m?10853519:15002620);for(let g=-2;g<=2;g++){let C=o+g*.58;d.box(h+4*R(C),f-1.26,i-4*M(C),.29,1.46,1,3158331,C)}}x.put("round",h,a,i,4.2,1.14,4.2,10198954),x.put("dome",h,a+.5,i,4.02,3.94,4.02,14212836);for(let m=0;m<12;m++){let f=(m+.5)*Math.PI/12,g=n*.65;x.box(h+4.01*R(f)*R(g),a+.5+4*M(f),i-4.01*R(f)*M(g),1.13,.26,.91,5397618,g,f-Math.PI/2);for(let C of[-.52,.52])x.box(h+4.06*R(f)*R(g)+C*M(g),a+.5+4.05*M(f),i-4.06*R(f)*M(g)+C*R(g),1.1,.17,.09,15857143,g,f-Math.PI/2)}}for(let n=0;n<12;n++)r(7.6+.5*n,-6.27-n*.27,8.5,.59,.34,3.9,11910859);return d.finish(),x.finish(),s.finish()}function Pe(t,d){let x=P(t,"Belvedere · steel and larch"),s=P(t,"Viewing scope",!0,{metalness:.56,roughness:.37});for(let c of[-14.65,6.56])for(let l=0;l<=12;l++){let e=2.54*(l-6),r=d(c,e);if(x.box(c,r+.446,e,.109,1.19,.112,4474955),x.box(c,r+1.028,e,.143,.046,.155,14542575),!l)continue;let n=e-2.54,p=d(c,n);for(let a of[.28,.58,.93,.988])x.rod([c,p+a,n],[c,r+a,e],a<.9?.013:a<.98?.063:.032,a<.9?7172984:a<.98?7622720:14871551);l%3===0&&x.box(c+.069,r+.69,e,.024,.13,.075,12727076)}for(let[c,l]of[[-13.92,13.09],[5.76,-7.87]]){let e=d(c,l),r=c<0?-1:1;s.put("round",c,e+.09,l,.29,.21,.29,3159871),s.put("round",c,e+.71,l,.101,1.28,.101,5268597);for(let n of[-.19,.19])s.box(c,e+1.36,l+n,.15,.46,.063,9017508),s.put("round",c,e+1.56,l+n*.48,.092,.64,.092,14068833,0,-Math.PI/2+r*.13),s.put("round",c+.34*r,e+1.605,l+n*.48,.096,.093,.096,2371641,0,-Math.PI/2+r*.13)}x.finish(),s.finish();let o=P(t,"Frost-riven schist",!0);for(let c=0;c<(t.low?104:220);c++){let l=t.random()*37-22,e=t.random()*42-21,r=H(D(e)-14.6,l-5.26,-l-13.42);if(r<=0)continue;let n=O(.89,r*.47)*(.35+t.random()),p=n*(.42+t.random()*.52),a=d(l,e),u=t.random()*.74;o.put("leaf",l,a,e,n,p,.69*n,c%2?6972512:4802642,u,.26),o.put("leaf",l,a+.46*p,e,.92*n,.65*p,n*.64,14872575,u,.26)}o.finish()}function Ee(t){let s=P(t,"Valais · flagstaff");s.rod([6.54,-.4,14.88],[6.54,4.38,14.88],.046,12896456),s.put("leaf",6.54,4.42,14.88,.084,.091,.084,13211475),s.finish();let o=new V({side:q,roughness:.9});o.onBeforeCompile=l=>{l.uniforms.now=t.light.clock,l.vertexShader=`attribute vec3 field; varying vec2 cloth; uniform float now;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      cloth=field.xy;
      float u=cloth.x, wave=9.*u-now*4.15+cloth.y;
      transformed.z+=u*(.18*sin(wave)+.09*sin(wave*2.1));
      transformed.y+=u*(.072*cos(wave)+.053*sin(6.*u-now*2.));
      transformed.x+=u*.061*sin(now*2.);
    `),l.fragmentShader=`varying vec2 cloth;
`+l.fragmentShader.replace("#include <color_fragment>",`
      vec2 q=abs(cloth-.5);
      float crossMask=1.-max(smoothstep(.092,.101,min(q.x,q.y)),smoothstep(.304,.319,max(q.x,q.y)));
      diffuseColor.rgb=mix(vec3(.87,.009,.021),vec3(.98),crossMask);
    `)},o.flatShading=!0;let c=U(t.root,"Swiss square · woven cross",o,20,8,(l,e)=>[6.54-.052-l*1.19,4.31-e*1.22-.13*l,14.88+.23*l,l,e,0]);c.receiveShadow=!0,c.castShadow=!0}function Me(t){let d=Ce(t.light,7497333,10996474);Re(t,d),be(t,d),Le(t,d);let x=De(t),s=we(t);return Pe(t,x),Ee(t),Te(t,"Blown summit flour",[[...k(265.58,1341,8.02),-42,4,-58,8],[...k(124.3,1448,10.46),-71,5,-43,9],[...k(149.4,1408,10.26),-55,3,-29,7]]),{height:x,offset:-4,photo:{x:-6,z:8,az:266,pitch:2.2,title:"마터호른 · 회른리 능선의 첫 홍조",first:!0},tick({sun:o}){s.emissive.setRGB(.26,.106,.024).multiplyScalar(1-A(o.y,-.065,.11))}}}worldResult=Me(worldContext);worldResult.schedule={dawn:1798786005346,rise:1798787445346,contact:1798790998849,full:1798791183233,end:1798791939355};
return worldResult}
