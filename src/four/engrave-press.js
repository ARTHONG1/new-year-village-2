// 해오름 판화집 · drawCard(id, width) regenerates a plate at any resolution.
// Coordinates here and in the other plates are measured on a 400 × 680 copper plate.
import { figures } from './engrave-figures.js'

const PI = Math.PI
const ink = '#100f22', gold = '#efbf6d', pale = '#ffedbb', bronze = '#af7145', pearl = '#fff6dc'
const jade = '#2fb099', lapis = '#386caa', coral = '#ed7060', iris = '#9976c8'
// Sky at zenith, at the horizon, enamel body & highlight.
const inlays = [
  ['#19203d', '#b84932', '#962d39', '#ff8a52'], ['#131536', '#185482', '#245693', '#79d6ed'],
  ['#110f2c', '#634377', '#593276', '#dda0db'], ['#0b1c2e', '#176058', '#147368', '#7adeb0'],
  ['#2d1733', '#b45157', '#a33757', '#ff9590'], ['#2b1a26', '#ae6d37', '#884531', '#f7b453'],
  ['#0c1532', '#326d83', '#16516c', '#57c3c2'], ['#331532', '#873a66', '#672451', '#ff9385'],
]
const palette = [6,0,1,3,5,7,4,1,5,6,7,0,3,2,6,7,0,1,2,0,5,3]
const numerals = '0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(' ')
const arch = 'M29 541V200Q29 90 146 66L200 40L254 66Q371 90 371 200V541L323 589H77Z'

export function press(canvas, id) {
  const c = canvas.getContext('2d', { alpha:false })
  c.scale(canvas.width/400, canvas.height/680)
  c.lineCap = c.lineJoin = 'round'
  const suit = Math.floor((id - 22)/14), rank = (id - 22)%14 + 1
  const [sky, dusk, enamel, light] = inlays[id < 0 ? 2 : id < 22 ? palette[id] : [0,6,2,3][suit]]
  let seed = 0x20270101 + (id+1)*32771
  function rand() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
    return seed/4294967296
  }
  function wash(x,y,u,v,...colors) {
    const g = c.createLinearGradient(x,y,u,v)
    colors.forEach((f,i) => g.addColorStop(i/(colors.length-1),f))
    return g
  }
  function path(d, fill, stroke=gold, width=2) {
    const p = typeof d === 'string' ? new Path2D(d) : d
    if (fill) { c.fillStyle = fill; c.fill(p) }
    if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke(p) }
  }
  const line = (d,color=gold,width=1.4) => path(d,null,color,width)
  function oval(x,y,w,h,f,s=gold,t=2) {
    const p = new Path2D()
    p.ellipse(x,y,w,h,0,0,2*PI)
    path(p,f,s,t)
  }
  const dot = (x,y,r,f=gold,s=null,t=2) => oval(x,y,r,r,f,s,t)
  // Symbols are positioned by their optical centres. Angles in degrees, sx<0 mirrors.
  function at(x,y,s,a,draw,sy=s) {
    c.save(); c.translate(x,y); c.rotate(a*PI/180); c.scale(s,sy)
    draw(); c.restore()
  }
  function mirror(draw,x=200) { at(x,0,1,0,draw); at(x,0,-1,0,draw,1) }
  function ring(n,x,y,draw,offset=0) {
    for (let i=0;i<n;i++) at(x,y,1,i*360/n+offset,() => draw(i))
  }
  function star(x,y,r,f=pale,points=4,b=.27,angle=0) {
    const p = new Path2D()
    for (let i=0;i<2*points;i++) {
      const a = PI*(i/points+angle/180), d = r*(i%2 ? b : 1)
      p.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d)
    }
    p.closePath(); path(p,f,null)
  }
  function jewel(x,y,r,f=light) {
    at(x,y,r/10,0,() => {
      path('M0 -15L10 0L0 15L-10 0Z',f,pale,1.6)
      path('M-9 0H1V13Z M9 0H1V-13Z','#170d2c72',null)
      path('M-7 -1L0 -12L-3 -2Z',pearl,null)
    })
  }
  function flower(x,y,r,f=coral,n=7) {
    at(x,y,r/28,0,() => {
      ring(n,0,0,() => {
        path('M0 0C-7 -2 -16 -23 0 -29C16 -23 7 -2 0 0Z',f,pale,1.4)
        line('M0 -7V-21',gold,1.4)
      })
      dot(0,0,8,gold,ink,2); dot(0,0,4,ink)
    })
  }
  function leaf(x,y,s,a,f=jade) {
    at(x,y,s, a,() => {
      path('M0 0Q-22 -24 2 -46Q19 -14 0 0Z',f,gold,1.7)
      line('M0 5Q-5 -19 1 -38 M-3 -18L-10 -25 M-3 -11L7 -22',pale,1.3)
    })
  }
  function rays(x,y,r,n=32,size=28) {
    ring(n,x,y,i => {
      const end = r + size*(i%2 ? .52 : 1)
      path(`M-1.8 -${r}L0 -${end}L1.8 -${r}Z`,gold,null)
      if (i%2===0) dot(0,-end-5,1.6,pale)
    })
  }
  function sun(x,y,r) {
    rays(x,y,r+4,40,r*.54)
    dot(x,y,r,wash(x-r,y-r,x+r,y+r,pearl,'#ffc769','#d9452d'),pale,3)
    dot(x,y,r*.9,null,bronze,1.6)
    for (let i=1;i<7;i++) {
      const h=i*r/8,w=Math.sqrt(.8*r*r-h*h)
      line(`M${x-w} ${y+h}h${2*w}`,pale,1.5)
    }
  }
  function moon(x,y,r,a=-20) {
    at(x,y,r/50,a,() => {
      dot(0,0,54,null,gold,1.3)
      path('M18 -47C-73 -62 -69 65 19 47C-21 40 -28 -28 18 -47Z',wash(-24,-50,0,52,pale,gold,bronze),pearl)
      line('M-8 -42C-54 -23 -51 34 -3 43',bronze)
      star(16,-3,21,pearl,6)
    })
  }
  function birds(x,y,s=1) {
    at(x,y,s,0,() => line('M-28 0Q-13 -3 0 12Q4 -4 27 -12 M15 28Q24 24 32 31Q36 18 51 18 M-22 39Q-16 36 -8 42L2 33',pale,2.5))
  }
  // Long incised folds on the hills; the headland is different on every plate.
  function hills(y, snow=false) {
    for (let j=0;j<3;j++) {
      const peaks = [[0,y+60*j]]
      for (let x=42;x<460;x+=52+rand()*61) peaks.push([x, y+58*j-30+rand()*90])
      path('M'+peaks.map(pt=>pt.join(' ')).join('L')+'L480 680H0Z',
        wash(0,y+j*58,0,640,snow ? ['#debfb9','#767496','#374467'][j] : [dusk,enamel,sky][j],ink),gold,1.6)
      for (let k=0;k<peaks.length-1;k++) {
        const [x0,y0] = peaks[k], [x1,y1] = peaks[k+1]
        for (let i=0;i<10;i++) {
          const u=i/10
          line(`M${x0+u*(x1-x0)} ${y0+u*(y1-y0)+5} q-19 10 -25 35`, '#ffdfa675',1.3)
        }
      }
    }
  }
  function sea(y) {
    path(`M0 ${y}H400V680H0Z`,wash(0,y,0,600,'#357493','#135069','#11243d',ink),pale,2)
    for (let i=0;i<40;i++) {
      const x=20+rand()*335,t=y+rand()*68
      line(`M${x} ${t}h${5+rand()*45}`,i%2 ? '#b5e1dd9c' : '#ffe198cc',.9+rand()*1.7)
    }
    for(let i=0;i<6;i++) {
      const start = Math.round(50-120*rand()), h = y+70+i*29
      at(start,h,.9+i*.1,0,() => {
        let wave = 'M-160 0'
        for (let j=0;j<6;j++) wave+=' c74 31 72 -54 134 -26 q-26 0 -18 20 q5 8 18 6'
        path(wave+'V350H-160Z',wash(0,-33,0,45,i%2 ? '#229899' : '#2e708c',sky),pale,2)
        for (let j=1;j<=3;j++) at(0,j*6,1,0,() => line(wave,'#ffe6aeaa',1.1))
      })
    }
  }
  function garden(y,count=9) {
    for (let i=0;i<count;i++) {
      const x = 32+i*336/(count-1),a=rand()*70-35
      at(x,y+25,.74+rand()*.66,a,() => {
        line('M0 10Q-7 -28 0 -51',pale,2.4)
        leaf(-3,-10,.72,-56,'#277d6c'); leaf(-3,-22,.6,57,'#57b586')
        flower(0,-50,10+rand()*11,[light,coral,gold][i%3],6)
      })
    }
  }
  function vessel(x,y,s=1) {
    at(x,y,s,0,() => {
      path('M-93 -12Q-5 -1 99 -24Q61 25 12 25H-52Z',ink,pale,3)
      line('M-75 -2Q-2 14 73 -10 M0 0V-173',gold,4)
      path('M-9 -155Q-91 -111 -74 -22Q-54 -37 -10 -24Q-42 -81 -9 -155Z M6 -153L74 -37L9 -28Z',wash(-73,-140,58,0,light,pearl,'#e7a456'),ink)
      line('M-20 -138Q-65 -92 -57 -39 M15 -116L19 -43L59 -45',bronze,2)
      path('M0 -171Q23 -185 53 -159Q36 -165 0 -151Z',coral)
    })
  }
  // Four stamps, individually readable even on the ten-pip plates. Staff/sword length 200,
  // cup height 110, coin diameter 100, all centred on (x,y).
  function wand(x,y,s=1,a=0) {
    at(x,y,s,a,() => {
      path('M-6 97L-9 -78L0 -94L9 -78L6 97Q0 104 -6 97Z',wash(-9,0,9,0,ink,bronze,coral,ink),pale,2.8)
      line('M-2 -68L-1 93M-8 -52H8M-8 -44H8M-6 83H6',gold,2.5)
      leaf(-4,-52,.74,-48); leaf(6,-59,.65,40,light)
      jewel(0,-85,11,coral)
    })
  }
  function cup(x,y,s=1,a=0,f=light) {
    at(x,y,s,a,() => {
      path('M-34 -43C-77 -57 -43 -8 -18 -7M34 -43C77 -57 43 -8 18 -7',null,gold,5)
      path('M-38 -49Q-32 -3 -6 6Q-6 42 -29 45V53H29V45Q6 42 6 6Q32 -3 38 -49Z',wash(-40,0,38,0,bronze,pale,'#e4a24d',pale,bronze),pearl,2)
      path('M-33 -36Q0 -29 33 -36Q22 -7 0 1Q-22 -7 -33 -36Z',wash(-32,-20,31,-20,ink,f,ink),bronze)
      oval(0,-48,39,7,ink,pale,3); oval(0,-47,29,3,f,null)
      line('M-20 -33Q-18 -13 0 -3Q18 -13 20 -33 M-16 40H16 M-24 46H24',gold,2.5)
      jewel(0,-18,8,coral); dot(0,16,8,ink,gold); dot(0,16,4,f)
    })
  }
  function sword(x,y,s=1,a=0) {
    at(x,y,s,a,() => {
      path('M-6 91V29H6V91Z',ink,gold,3)
      path('M-12 39L-10 -67L0 -102L10 -67L12 39Z',pearl,gold,2.5)
      path('M0 -98L9 -66L10 37H0Z','#71a0b4',null)
      line('M0 -75V23M-6 59H6M-6 68H6M-6 77H6',bronze,1.5)
      path('M-39 53Q-36 30 0 36Q36 30 39 53Q17 41 0 54Q-17 41 -39 53Z',gold,pale)
      jewel(0,44,10,enamel); dot(0,91,9,gold,pale); dot(0,91,5,enamel)
    })
  }
  function coin(x,y,s=1,a=0) {
    at(x,y,s,a,() => {
      dot(0,0,50,wash(-36,-36,28,44,pale,bronze,gold,pale,bronze),pale,3)
      dot(0,0,42,wash(-22,-40,29,40,ink,enamel,ink),ink,2)
      dot(0,0,36,null,gold,1.6)
      star(0,0,36,pale,5,.4); star(0,0,26,gold,5,.43)
      line('M0 -29L17 23L-28 -9H28L-17 23Z',bronze,2.6)
      ring(15,0,0,() => dot(0,-46,1.6,ink))
    })
  }
  function back() {
    // No indication of orientation. Two interlocking astrolabes surround a compass rose.
    for (let i=0;i<2;i++) at(200,340,1,180*i,() => {
      mirror(() => {
        path('M0 -334L166 -309Q74 -286 50 -177Q40 -122 160 -103Q3 -28 0 -195Z',wash(0,-321,65,-102,'#154c62','#173248',ink),gold,2.5)
        for (let k=0;k<8;k++) line(`M${k*12+20} -309Q-26 -150 ${k*12+63} -111`,'#dfb969aa',1.3)
        path('M176 -290C-23 -197 164 -75 150 -182C126 -144 95 -199 176 -290Z',enamel)
        line('M178 -258C65 -169 149 -147 148 -164C147 -186 120 -132 171 -119',pale,2)
        for(let k=0;k<6;k++) leaf(146-k*12,-268+k*14,.52,11-k*15,k%2 ? gold : '#2c737d')
        jewel(136,-220,11); star(164,-97,21)
      },0)
      moon(0,-234,42,-90); rays(0,-234,48,28,21)
      for (let j=0;j<5;j++) dot(0,-295-j*6,1.8)
      star(0,-172,16)
    })
    dot(200,340,165,ink,gold,4); dot(200,340,157,null,pale)
    ring(48,200,340,i => {
      line('M0 -155V-139',i%3 ? bronze : pale,i%3 ? 1.4 : 3)
      if (i%3===0) jewel(0,-133,4,jade)
    })
    ring(16,200,340,i => path('M0 -146Q-47 -68 0 -22Q47 -68 0 -146Z',i%2 ? '#294c65' : enamel,gold,2))
    for(let i=0;i<8;i++) oval(200,340,102+i*2.3,102+i*2.3,null,i%2 ? bronze : gold,.9)
    star(200,340,150,ink,8,.33); star(200,340,146,pale,8,.28)
    ring(8,200,340,() => path('M0 -142L14 -36L0 0Z',bronze,null))
    dot(200,340,49,ink,gold,4); dot(200,340,41,enamel,pale)
    star(200,340,38,gold,8,.48,22.5); jewel(200,340,15,jade)
  }
  function bind(name) {
    c.restore()
    const foil = wash(0,20,380,660,bronze,pale,gold,bronze,pale,gold,bronze)
    const rail = 'M36 12H364L388 36V644L364 668H36L12 644V36Z'
    line(rail,foil,6); line('M40 22H360L378 40V640L360 658H40L22 640V40Z',gold,1.5)
    if (name) {
      line(arch,foil,4)
      // Roman numeral over the keystone, Korean title in the cartouche.
      const mark = id<22 ? numerals[id] : rank<=10 ? numerals[rank] : ['P','Kn','Q','K'][rank-11]
      path('M128 43Q177 38 200 17Q223 38 272 43Q247 80 200 87Q153 80 128 43Z',ink,gold,2.8)
      mirror(() => { jewel(54,49,5); line('M2 80Q35 74 54 59',bronze) })
      c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=pale
      c.font='bold 28px Georgia,serif'; c.fillText(mark,200,55,89)
      mirror(() => { line('M0 645H99L115 632M117 622H145',foil,2.5); jewel(136,622,6) })
    }
    mirror(() => {
      if (name) {
        for (let j=0;j<4;j++) line(`M${164-j*8} 189Q${159-j*9} ${89-j*4} ${46+j*16} 69`,foil,1.5)
        path('M166 544L166 600Q160 568 108 580Z',enamel,gold,2)
        line('M156 567Q144 571 128 574M157 555L157 580',pale,2)
      }
      for (let j=0;j<2;j++) at(0,j*680,1,0,() => {
        path('M157 28C178 95 116 91 118 64C121 48 142 57 134 67Q153 68 110 27Z',enamel,gold,2)
        line('M78 31Q167 35 131 95C116 114 93 70 63 81 M163 104Q127 99 121 82',foil,2.4)
        leaf(156,39,.94,-72,gold); leaf(161,49,1.03,164,enamel)
        jewel(164,37,11,light); star(103,51,13,gold)
        for (let i=0;i<6;i++) dot(181,68+13*i,2,pale)
      },j ? -1 : 1)
      path('M182 274Q174 321 157 340Q174 359 182 406Q198 342 182 274Z',ink,foil,1.9)
      jewel(178,340,12,light); star(178,304,7); star(178,376,7)
    })
    if (name) {
      // Lay the nameplate over the corner scrolls; scale its ends to the actual glyph width.
      c.font='bold 34px "AppleMyungjo", "Nanum Myeongjo", "Batang", serif'
      const w = Math.min(c.measureText(name).width,241)
      at(200,619,1,0,() => {
        const r = w/2 + 10
        path(`M${-r} -24H${r}l18 24 -18 24H${-r}l-18 -24Z`,ink,foil,2.2)
        mirror(() => jewel(r+6,0,4),0)
      })
      c.fillStyle = pale
      c.fillText(name,200,619,241)
    }
    // Fixed flecks of foil and paper tooth. No readback or retained pixel buffer.
    for (const color of ['#ffeaba47','#140d2059']) {
      c.fillStyle=color
      for(let k=0;k<1360;k++) c.fillRect(rand()*400,rand()*680,.5+rand()*1.5,.6+rand()*1.4)
    }
  }

  c.fillStyle = wash(0,0,400,680,sky,ink,'#20132b',ink,sky); c.fillRect(0,0,400,680)
  c.save()
  c.clip(new Path2D(id === -1 ? 'M27 28H373V652H27Z' : arch))
  c.fillStyle = id===-1 ? wash(0,0,400,680,ink,'#2b163d',sky,'#2b163d',ink) : wash(0,70,0,560,ink,sky,dusk,sky)
  c.fillRect(0,0,400,680)
  for(let i=0;i<155;i++) {
    const x=rand()*400, y=rand()*610
    if (i%15===0) star(x,y,rand()*7+5)
    else dot(x,y,rand()*1.75+.5, i%2 ? '#fbe6acbc' : '#ffeaae71')
  }
  const tools = { ink,gold,pale,bronze,pearl,jade,lapis,coral,iris,sky,dusk,enamel,light,
    rand,wash,path,line,oval,dot,at,mirror,ring,star,jewel,flower,leaf,rays,sun,moon,birds,
    hills,sea,garden,vessel,wand,cup,sword,coin,back,bind }
  return { ...tools, ...figures(tools) }
}
