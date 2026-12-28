// Composite figure stamps. Portraits face right; a negative size turns them to the left.
export function figures(t) {
  const { path,line,dot,oval,at,mirror,star,jewel,wash,leaf,flower,rays,
    ink,bronze,gold,pale,pearl,jade,coral,sky,dusk,enamel,light } = t
  const skin = '#ffd49b'
  function crown(x,y,s=1) {
    at(x,y,s,0,() => {
      path('M-43 6L-51 -36L-27 -15L-19 -48L0 -19L21 -48L28 -16L51 -36L42 6Q0 16 -43 6Z',wash(-50,0,50,0,bronze,pale,gold,bronze,gold),pale)
      line('M-41 0Q0 -15 41 0M-38 6Q0 -5 38 6',enamel,3)
      for(let i=-1;i<=1;i++) jewel(i*25,i===0?-10:-7,i===0?10:6,enamel)
    })
  }
  function face(x,y,s,role='maid',tilt=0) {
    at(x,y,s,tilt,() => {
      const old = ['king','sage','priest'].includes(role), curl = old ? '#cb8f5b' : ink
      const hair = wash(-60,-41,42,63,curl,old ? pale : dusk,curl)
      // Nape, cheek, eyelid and earring are separate so the hair can flow over the robe.
      path('M-48 -40Q-64 9 -42 32L-43 64L8 94L17 68L8 45Q34 60 35 31L40 22L37 13L47 10L36 -9Q32 -73 -48 -40Z',wash(-19,53,28,-12,'#bc6250',skin,pearl),ink,3)
      line('M6 -15Q19 -24 32 -14M12 -4Q22 2 29 -8M19 -2L13 1',ink,3)
      line('M29 -5Q25 2 31 7L37 9M29 19L38 20M31 24L36 24M-3 39L8 45',bronze,1.8)
      path('M26 21Q35 16 39 20Q36 26 26 21Z','#b74d3f',null)
      path('M-9 1Q-19 -9 -22 4Q-21 20 -10 20',skin,bronze)
      if (old) {
        path('M-13 14Q6 41 20 29L35 30Q46 63 19 95Q22 78 -1 66Q-24 54 -13 14Z',hair,gold)
        for (let j=0;j<5;j++) line(`M${-9+8*j} ${29+j*2}q-1 17 16 ${30+j*3}`,bronze,1.5)
        path('M35 18Q26 11 12 24L-1 27Q9 36 35 18',hair,bronze,1.3)
      }
      if (role === 'sage') {
        path('M48 -21Q15 -47 -1 -11Q-45 37 -13 104Q-66 122 -111 159C-49 12 -91 -59 -22 -75Q16 -79 48 -21Z',wash(-71,0,39,40,sky,light,ink),pale,3)
        line('M42 -21C-38 -46 -63 58 -27 100L-83 131 M4 -61Q-54 -64 -63 58',gold,3)
        return
      }
      path('M36 -18Q16 -17 -4 0Q-16 -12 -22 6C-32 29 -7 58 -36 81C-52 97 -96 86 -85 133C-137 88 -52 69 -61 25C-76 -61 -12 -85 36 -39L45 -23Z',hair,gold,2.4)
      for(let j=0;j<6;j++) line(`M${38-j*7} ${-26-j*5}C${-67-j*2} ${-38-j*4} ${22-j*8} 69 ${-63-j*6} ${83+j*4}`,old ? bronze : gold,1.35)
      line('M-17 17V41',pale,2); jewel(-17,47,6,light)
      if (role === 'king' || role === 'queen') crown(-7,-43,1.04)
      else if (role === 'priest') {
        path('M-58 -33Q-55 -97 -7 -128Q31 -93 38 -43L19 -28Z',wash(-45,-60,31,-84,ink,enamel,light))
        line('M-6 -112V-42M-26 -86H14 M-54 -46L32 -54',gold,5); jewel(-6,-60,9)
      } else if (role === 'knight') {
        path('M-32 -58C-108 -146 -117 12 -205 -55C-154 31 -93 -57 -46 -22Z',light)
        line('M-49 -51Q-79 -93 -145 -36',pale,3)
        path('M-58 31Q-95 -93 26 -60L59 -24L-1 -14L-8 23Z',wash(-59,-34,43,9,sky,pale,enamel),gold,3)
        line('M-57 24L-19 17L-12 -28L41 -36 M-3 -59L5 -30',pale,3)
        dot(-26,-4,12,enamel,gold,3); star(-26,-4,9)
      } else if (role==='page') {
        path('M-53 -34Q-49 -106 87 -68Q36 -57 31 -20Z',enamel,gold,3)
        line('M-61 -36Q-19 -42 46 -17',gold,8); leaf(-43,-45,1.6,-42,coral)
      } else {
        flower(-39,-12,18,light,6); leaf(-50,-27,.74,-35)
      }
    },Math.abs(s))
  }
  function robe(x,y,s,role='maid',tilt=0) {
    at(x,y,s,0,() => {
      path('M-23 36C-135 66 -54 196 -148 313L130 313C68 228 110 184 70 113Q48 73 0 53Z',wash(-108,112,92,210,ink,enamel,light,enamel,sky),pale,3)
      for(let j=0;j<10;j++) line(`M-2 82C${-7*j} 160 ${96-18*j} 220 ${110-25*j} 310`,j%3 ? gold : '#fef0cdbb',j%3 ? 1.4 : 3.4)
      path('M-51 62Q-32 136 58 162L71 129Q19 118 -6 46Z',ink,gold,3)
      line('M-34 68Q-4 132 58 146',pale,4); jewel(44,140,13,light)
      face(0,0,1,role,tilt)
      // Sleeve and upturned hand
      path('M-80 133C-111 222 -94 269 -66 285Q-4 284 91 197L68 165Q-58 256 -31 134',wash(-72,209,39,137,sky,enamel,light),gold,3)
      for (let j=0;j<5;j++) line(`M${-77+j*8} 170Q${-108+j*8} ${346-j*16} ${76-j*2} ${187-j*4}`,gold,1.8)
      path('M76 166Q76 147 91 131Q102 129 93 146L142 132Q146 139 132 146Q113 157 99 173L87 183Z',skin,bronze,2)
      line('M95 156L127 140M87 171L118 150',bronze,1.3)
      path('M52 164L76 149L101 191L80 211Z',ink,pale,3); jewel(76,179,10)
    },Math.abs(s))
  }
  function wing(x,y,s,a=0) {
    at(x,y,s,a,() => {
      for (let j=0;j<7;j++) at(0,0,1-j*.04,-j*10,() => {
        path('M0 0Q63 -117 133 -174Q126 -38 0 0Z',wash(0,0,104,-136,enamel,light,pale),pale,2.4)
        line('M5 -3Q77 -55 123 -153 M29 -24Q72 -42 93 -81',bronze,2)
      })
    },Math.abs(s))
  }
  function horse(x,y,s,f=pale) {
    at(x,y,s,0,() => {
      path('M-98 142C-184 46 -81 -12 -125 -74Q-90 -71 -72 -31Q-64 -79 -16 -76L18 -39Q-98 55 -25 106Z',enamel,gold,3)
      for(let i=0;i<7;i++) line(`M-52 -55 Q${-155+i*12} -4 ${-105+i*11} ${113-i*6}`,pale,2)
      path('M-124 157Q-98 -31 -14 -50L-25 -87L9 -62L30 -85L34 -37L96 47Q94 80 61 69L19 32Q-21 34 -16 9Q-33 63 29 136Q-22 176 -124 157Z',wash(-48,135,17,-39,sky,f,f),gold,3)
      line('M-12 -44L21 -12Q10 24 -17 35 M61 27L38 47 M70 60L91 59 M46 27Q-31 125 -144 111',bronze,5)
      path('M8 -16Q20 -23 30 -7Q10 -6 8 -16Z',ink,null)
      dot(80,45,5,ink); dot(-14,23,12,gold,bronze); dot(-14,23,7,enamel)
    }, Math.abs(s))
  }
  function tree(x,y,s=1) {
    at(x,y,s,0,() => {
      for(let i=0;i<90;i++) {
        const a=t.rand()*6.28,d=130*Math.sqrt(t.rand())
        const xx=Math.cos(a)*d, yy=Math.sin(a)*d*.67-233
        dot(xx,yy,16+12*t.rand(),[sky,'#21504c','#2d8161',enamel][i%4],bronze,1)
        leaf(xx,yy,.5,140*t.rand()-70,i%2 ? '#185244' : jade)
      }
      path('M-68 0Q-12 -39 -29 -148Q-36 -211 -114 -234Q-66 -235 -18 -190Q-19 -248 -47 -297Q-2 -272 4 -194Q78 -222 80 -277Q96 -208 27 -173Q-3 -46 60 0Z',wash(-36,-97,32,-97,sky,bronze,ink),pale,2)
      line('M-36 -13C27 -129 -51 -176 -25 -237 M-80 -218Q24 -176 5 -133L18 -28 M12 -163Q12 -186 58 -218',gold,2)
    })
  }
  function scales(x,y,s=1) {
    at(x,y,s,0,() => {
      line('M0 94V-106M-58 102Q0 78 58 102M-92 -48Q-73 -75 0 -60Q73 -75 92 -48',pale,7)
      mirror(() => {
        line('M48 36L85 -52L122 36Z',gold,2.7)
        path('M43 26H126Q91 96 43 26Z',wash(43,43,126,43,bronze,pale,gold),pale,2.4)
        line('M56 37H112',bronze,3)
      },0)
      jewel(0,-59,14); star(0,-108,24,gold,6)
    })
  }
  function lantern(x,y,s=1) {
    at(x,y,s,0,() => {
      rays(0,0,44,24,18)
      oval(0,-58,15,19,null,gold,4)
      path('M-34 -33L0 -64L34 -33L24 39H-24Z',wash(0,-52,0,38,bronze,pale,gold),pale,3)
      star(0,0,22,pearl,6)
      line('M-30 -33H30L17 35H-17L-30 -33 M-18 -33L-11 35M18 -33L11 35',bronze,4)
      line('M-29 40H29',gold,7); jewel(0,50,7)
    })
  }
  return { face,robe,crown,wing,tree,horse,scales,lantern }
}
