// Forty pip plates and sixteen court portraits. A pip is a physical part of the
// scene (doorway, wake, fence, stained glass, etc.), never a count overlaid on a stock image.
export function minor(t,suit,rank) {
  if (rank > 10) return portrait(t,suit,rank)
  const print = [flame,tide,wind,earth][suit]
  print(t,rank)
}

function fire(t,x,y,s) {
  const {at,path,wash,coral,gold,pale,pearl} = t
  at(x,y,s,0,()=>{
    path('M0 0Q-68 -30 -35 -80Q-43 -41 -21 -58Q4 -75 -3 -138Q36 -97 22 -58L44 -81Q64 -10 0 0Z',wash(0,-135,0,0,coral,gold),pale,2)
    path('M0 -4Q-37 -31 8 -77Q-6 -52 16 -47Q29 -12 0 -4Z',pearl,null)
  })
}
function cottage(t,x,y,s=1) {
  const {at,path,line,dot,wash,sky,enamel,pale,bronze,gold,light,ink} = t
  at(x,y,s,0,()=> {
    path('M-88 0V-82H82V0Z',wash(-90,0,90,0,ink,enamel,sky),gold,2)
    path('M-114 -73Q-64 -74 0 -151Q53 -82 114 -73Q44 -54 -114 -73Z',wash(0,-156,0,-64,light,sky),pale,3)
    for(let j=-4;j<=4;j++) line(`M${j*11} ${Math.abs(j)*12-141}L${j*22} -73`,pale,1.3)
    for (const a of [-60,60]) at(a,-39,1,0,()=> {
      path('M-18 -19H18V14H-18Z',gold,pale,2)
      line('M0 -17V12M-18 0H18',bronze,3)
    })
    path('M-25 0V-50Q0 -71 25 -50V0Z',ink,gold,3); dot(16,-20,3,gold)
    line('M-96 0H96M-100 7H100',gold,4)
  })
}
function flame(t,n) {
  const {path,line,dot,oval,mirror,at,star,leaf,jewel,wash,flower,sun,moon,birds,sea,garden,hills,
    vessel,horse,face,robe,wand,ink,sky,light,enamel,pale,gold,bronze,jade,coral,pearl} = t
  switch(n) {
    case 1:
      sun(200,285,107); hills(430)
      for(let j=0;j<7;j++) {
        const y=453-36*j
        line(`M199 ${y+42}q${j%2 ? 62:-62} -35 0 -89`,jade,6)
        leaf(j%2 ? 227:173,y,1.2,j%2 ? 51:-51,j%2 ? gold:jade)
      }
      fire(t,200,238,1); wand(200,367,1.94); garden(609,7); break
    case 2:
      sea(353); vessel(306,398,.45); birds(124,205)
      mirror(()=>wand(121,345,1.75,7))
      dot(200,341,93,wash(115,268,263,423,jade,'#285a87',sky),pale,4)
      oval(200,341,56,93,null,gold,2); oval(200,341,93,39,null,gold,2)
      path('M143 270L168 282L196 271L201 294L179 328L143 312L163 347L197 361L213 393L186 415L164 377L153 347L119 319Z M236 263L282 316L249 344L220 322Z',gold,pale)
      line('M172 216L177 239M227 439L233 474L280 489H133L175 474',gold,6)
      break
    case 3:
      sun(125,207,69); sea(344); vessel(113,368,.67); vessel(226,411,.42); birds(254,221)
      robe(293,372,-.84,'page',-12)
      wand(60,428,1.29,-6); wand(207,385,1.72,4); wand(322,366,1.98,7); break
    case 4:
      sun(200,234,60); hills(348); cottage(t,198,484,.94)
      mirror(()=>{
        wand(125,319,1.98); wand(87,368,1.79)
        line('M145 203Q99 305 0 263',pale,6)
        for (let j=0;j<7;j++) {
          const x=19*j+7,y=269+13*Math.sin(j*.7)-j*j*1.1
          leaf(x,y,.76,51,j%2 ? jade:gold); flower(x,y,15,j%2 ? light:coral)
        }
      }); garden(576); break
    case 5:
      hills(439); mirror(()=>face(110,467,-.96,'page',-22))
      for (const [x,y,a] of [[176,315,-36],[227,300,24],[188,351,-9],[224,350,48],[185,362,-51]]) wand(x,y,1.83,a)
      star(199,337,34,pale,10); star(199,337,19,coral,10); break
    case 6:
      sun(158,209,91); hills(403)
      for(let i=0;i<5;i++) wand(68+66*i,396,1.45,10*i-19)
      horse(176,414,1.29); face(127,226,1.09,'knight',-4)
      mirror(()=>{
        line('M0 278Q86 237 48 147',gold,3)
        for(let j=0;j<8;j++) leaf(13+49*Math.sin(j*.31),271-j*16,1,100-15*j,j%2 ? gold:jade)
      },278)
      wand(278,351,2.05); break
    case 7:
      birds(120,205); hills(260)
      path('M48 612L71 397L176 309L235 344L305 479L367 548V621Z',wash(97,339,283,523,bronze,enamel,ink),gold,3)
      for(let j=0;j<7;j++) line(`M${176+j*9} ${320+j*5}q-43 98 -23 207`,bronze,2)
      wand(197,244,1.42,12); fire(t,215,204,.78)
      for(let i=0;i<6;i++) wand(66+53*i,494,1.16+Math.abs(i-2.5)*.075,28-i*12)
      break
    case 8:
      sun(310,239,59); hills(426); sea(505)
      for(let j=0;j<8;j++) {
        const x=109+(j%2)*157, y=180+j*38
        at(x,y,1,53,()=>line('M-23 -3V109M4 51V173M22 12V146','#ffeda587',2))
        wand(x,y,1.13,53)
      }
      break
    case 9:
      moon(223,174,52); hills(397)
      for(let i=0;i<8;i++) wand(53+i*42,366,1.5+.24*Math.sin(i*.9))
      line('M39 441L360 471M38 469L358 499',bronze,9)
      robe(157,365,1.12,'knight',25); wand(271,430,1.69,13)
      path('M230 459L294 478L289 493L235 484Z',pale,bronze); jewel(259,475,8); break
    case 10:
      hills(227); cottage(t,280,356,.62); path('M277 345Q382 480 153 587L338 606Q394 465 277 345',bronze,gold)
      face(129,324,1.07,'page',37)
      at(218,364,1,55,()=>{
        for(let j=0;j<10;j++) wand((j-4.5)*15,(j%3-1)*22,1.54,3*j-13)
        for(let i=0;i<4;i++) line(`M-86 ${-18+i*8}q87 29 172 0`,i%2 ? pale:bronze,7)
        jewel(2,11,17,jade)
      }); break
  }
}

function fish(t,x,y,s,a=0) {
  const {at,path,line,dot,wash,pale,light,ink,coral,bronze} = t
  at(x,y,s,a,()=> {
    path('M-42 -3L-89 -40Q-68 -1 -85 39L-42 8Q0 57 74 0Q8 -55 -42 -3Z',wash(0,-36,0,28,coral,pale,light),pale,3)
    path('M-22 -18L-9 -48L24 -27 M-16 18L-27 45L5 28',coral,pale)
    dot(44,-5,6,ink,pale); line('M28 -21Q4 -1 31 19 M11 -24Q-11 -2 7 19 M-9 -20Q-26 0 -10 17',bronze,2.5)
  })
}
function tide(t,n) {
  const {path,line,dot,oval,mirror,at,star,leaf,jewel,wash,flower,sun,moon,birds,sea,garden,hills,
    cup,tree,robe,crown,wing,ink,sky,light,enamel,pale,gold,bronze,jade,coral,pearl,lapis,iris} = t
  function spill(x,y,s=1) {
    at(x,y,s,0,()=>{
      path('M0 0Q13 54 44 39C65 31 123 56 68 59C-61 80 -22 29 -11 34Q5 24 0 0',light,pale,2)
      line('M-16 48L14 42M11 59L72 52',pearl,2)
    })
  }
  switch(n) {
    case 1:
      moon(200,161,40,-90); sea(444)
      mirror(()=>{
        wing(66,341,.75,5)
        for(let j=0;j<4;j++) line(`M0 342C${38+j*19} 166 ${124+j*8} 191 ${116+j*14} 459`,j%2 ? pale:light,5)
        for(let j=0;j<7;j++) dot(123+j*6,446+11*Math.sin(j*4),3+j*.6,light)
      }); cup(200,395,2.15); flower(200,265,33,pearl,8); break
    case 2:
      sun(200,219,69); sea(445)
      mirror(()=> {
        line('M0 195C-112 282 114 329 0 422',pale,8)
        fish(t,51,254,-.78,17); cup(86,401,1.41,15)
      }); flower(200,319,28,coral); star(200,212,29); break
    case 3:
      birds(119,165); sun(261,196,55); hills(398); garden(472,10)
      cup(200,285,1.36); cup(105,405,1.42,-23); cup(295,405,1.42,23)
      for(let j=0;j<7;j++) flower(57+j*48,524-47*Math.sin(j*1.3),21+j*1.8,[pale,coral,gold][j%3])
      break
    case 4:
      hills(282); tree(104,544,1.23); robe(252,347,-.84,'maid',23)
      for(let i=0;i<3;i++) cup(95+i*105,501,.88)
      wing(300,208,.42,-20); cup(279,214,1.03); star(277,135,24); break
    case 5:
      moon(140,202,57); sea(348)
      path('M24 481Q170 420 377 486V610H24Z',wash(99,457,97,579,sky,ink),gold,3)
      cup(248,297,.96); cup(324,285,.86)
      for(let i=0;i<3;i++) { const y=438+26*i; spill(125+i*96,y+.5,.8); cup(93+i*96,y,.81,129) }
      break
    case 6:
      sun(209,241,77); hills(341); cottage(t,201,355,.72)
      for(let j=0;j<6;j++) {
        const x=85+115*(j%3), y=j<3?365:521
        cup(x,y,.91); leaf(x,y-48,.74,-42); leaf(x,y-48,.76,49)
        flower(x,y-82,25,[pearl,coral,light][j%3]); dot(x,y-82,7,gold)
      }
      break
    case 7:
      for(let i=0;i<13;i++) {
        const x=30+28*i,y=298+45*Math.sin(i*.75)
        oval(x,y,64,41,wash(x,y-39,x,y+43,light,lapis,sky),gold,1.1)
      }
      for(let j=0;j<7;j++) {
        const x=j<3?100+j*100:68+(j-3)*88, y=j<3 ? j%2 ? 214:281:408+65*Math.sin(j*1.8)**2
        cup(x,y,.84)
        const emblem = [()=>moon(x,y-83,22),()=>crown(x,y-75,.48),()=>flower(x,y-82,24,coral),
          ()=>fish(t,x,y-78,.33,-27),()=>jewel(x,y-84,19,coral),()=>star(x,y-86,30,pale,7),()=>cottage(t,x,y-57,.26)][j]
        emblem()
      }
      break
    case 8:
      moon(242,179,59); hills(273,true)
      path('M229 306Q85 384 269 437L300 444Q125 363 229 306',pale,bronze)
      robe(220,300,.4,'sage',16)
      for(let j=0;j<8;j++) cup(65+90*(j%4),j<4 ? 423:532,.81)
      break
    case 9:
      star(200,162,49,pale,8); star(200,162,27,jade,8)
      for(let j=0;j<3;j++) {
        const y=249+122*j
        line(`M39 ${y+47}Q200 ${y+90} 361 ${y+47}`,gold,11)
        for(let i=0;i<3;i++) cup(86+114*i,y+(i%2)*14,.94,0,[light,jade,coral][(i+j)%3])
      }
      mirror(()=>leaf(96,211,.98,21)); break
    case 10:
      hills(336); cottage(t,200,462,.91)
      for(const [k,f] of [iris,lapis,jade,gold,coral].entries()) {
        const r=97+10*k
        line(`M${200-r} 385C${200-r} 126 ${200+r} 126 ${200+r} 385`,f,10)
      }
      for(let i=0;i<10;i++) {
        const a=i*Math.PI/9
        cup(200-134*Math.cos(a),356-215*Math.sin(a),.63,-(90-i*20)*.4)
      }
      garden(573,9); break
  }
}

function wind(t,n) {
  const {path,line,dot,oval,mirror,at,star,jewel,wash,flower,sun,moon,birds,sea,garden,hills,
    sword,face,robe,ink,sky,light,enamel,pale,gold,bronze,coral,pearl,lapis} = t
  function cloud(x,y,s) {
    at(x,y,s,0,()=>{
      path('M-108 0Q-179 -35 -86 -54C-66 -131 17 -106 24 -67C128 -111 151 -14 93 -28C158 -22 134 21 74 7Q-6 32 -108 0Z',wash(0,-97,0,9,light,enamel,sky),pale,2)
      line('M-80 -49C-124 -11 -54 -9 -52 -33C-54 -47 -76 -40 -63 -29 M28 -48C77 -94 97 -16 49 -28Q28 -42 56 -43 M-36 -9H74',gold,2)
    })
  }
  switch(n) {
    case 1:
      sun(200,241,95); cloud(75,371,.89); cloud(309,456,1.09)
      sword(200,349,1.96,-6); t.crown(170,209,1.28)
      mirror(()=>{
        for(let j=0;j<6;j++) t.leaf(60+j*12,528-j*13,.85,77-j*10,j%2 ? gold:light)
      }); break
    case 2:
      moon(200,184,62); sea(439); face(203,327,1.48,'maid',-5)
      path('M121 312Q176 338 251 303L263 336L139 360Z',enamel,pale,3)
      sword(192,391,1.85,-38); sword(213,391,1.85,38); jewel(199,382,13,coral); break
    case 3: {
      cloud(124,212,.85); cloud(281,231,.84)
      for(let j=0;j<44;j++) line(`M${41+t.rand()*330} ${233+245*t.rand()}l-8 27`,'#eeeeddaa',1.8)
      const heart='M201 504C-89 296 129 203 201 317C273 203 491 296 201 504Z'
      path(heart,wash(120,275,248,492,'#ff9c83','#c32947','#681b52'),pale,4)
      line('M77 327Q113 261 177 309M229 317Q277 263 317 319',gold,4)
      sword(200,338,1.74,180); sword(148,357,1.46,152); sword(252,357,1.46,208); break
    }
    case 4:
      moon(190,188,61,-90)
      for(let j=0;j<3;j++) sword(200,284+53*j,1.37,90)
      path('M15 552V425L186 476L377 461V576Z',wash(0,465,0,600,enamel,sky),gold)
      face(126,465,.99,'maid',-82); sword(201,521,1.48,-90); break
    case 5:
      sea(393); birds(111,192); cloud(241,239,.78)
      sword(161,319,1.38,-42); sword(229,313,1.35,49); sword(204,294,1.47,4)
      sword(147,488,1.07,111); sword(248,526,1.06,-75); star(214,335,27,pale,7); break
    case 6:
      moon(264,178,44); hills(328); sea(399)
      for(let i=0;i<6;i++) sword(85+44*i,316+27*Math.sin(i),1.2,-12+i*4)
      path('M38 364Q149 422 359 356Q330 443 286 465H127Q77 453 38 364Z',wash(0,364,0,465,bronze,enamel,sky),pale,4)
      line('M64 399Q187 466 335 390 M88 426Q176 478 303 428',gold,3)
      oval(200,418,33,22,ink,gold,3); star(200,418,20); break
    case 7:
      moon(207,199,60); hills(347); cottage(t,295,386,.54)
      sword(275,478,1.02,11); sword(327,492,1.08,-8)
      at(147,361,1,-25,()=>{
        for(let j=-2;j<3;j++) sword(j*37,(j%2)*24,1.29,2*j)
        line('M-95 33Q-6 64 88 29M-95 45Q-7 76 88 41',gold,7); jewel(2,53,14,coral)
      }); break
    case 8:
      sun(195,196,71); hills(354); robe(185,356,.76,'maid',37)
      mirror(()=>{
        for(let j=0;j<4;j++) sword(52+32*j,409-j*25,1.32+Math.sin(j)*.17,182+j*2)
        line('M146 405Q107 464 8 435 M143 487Q116 512 30 497',light,5)
      }); break
    case 9:
      moon(129,176,46,21); cloud(279,219,.74)
      for(let i=0;i<9;i++) sword(201+18*Math.sin(i),241+37*i,1.37,90)
      path('M50 610Q47 529 109 460Q122 421 162 437C207 440 210 568 300 606Z',enamel,gold,3)
      face(154,449,.79,'maid',33); break
    case 10:
      sun(200,260,72); sea(268); birds(318,210,.7)
      path('M0 418Q132 459 303 401Q404 374 439 410V690H0Z',wash(0,390,0,587,bronze,enamel,sky),gold,3)
      for(let j=0;j<10;j++) sword(57+31.5*j,391+73*(j%2)+12*Math.sin(j),.98,161+j*4)
      flower(203,551,29,pearl,8); break
  }
}

function earth(t,n) {
  const {path,line,dot,oval,mirror,at,star,leaf,jewel,wash,flower,sun,moon,birds,sea,garden,hills,
    vessel,tree,coin,scales,ink,sky,light,enamel,pale,gold,bronze,pearl,jade} = t
  switch(n) {
    case 1:
      sun(200,218,68); hills(340)
      path('M131 601Q179 501 244 483Q115 463 186 394Q148 465 271 471Q198 546 224 606Z',gold,pale)
      mirror(()=> {
        line('M130 479V264Q130 174 0 162',bronze,17)
        for(let i=0;i<7;i++) {
          leaf(131,248+i*41,.94,i%2 ? 41:-60,jade)
          if(i%2===0) flower(131,251+i*41,17,pearl)
        }
      }); coin(200,311,1.95); garden(584); break
    case 2:
      moon(257,167,45); sea(401); vessel(301,449,.49); vessel(86,501,.42)
      const loop='M195 350C-64 62 518 171 208 352C-77 518 440 679 195 350Z'
      line(loop,ink,24); line(loop,jade,16); line(loop,pale,3)
      coin(169,255,1.43); coin(222,445,1.35); break
    case 3:
      hills(381); cottage(t,208,506,.69)
      for(let j=0;j<3;j++) {
        const d=122+j*16
        line(`M${200-d} 558V274Q${200-d} 164 200 ${104+j*13}Q${200+d} 164 ${200+d} 274V558`,j%2 ? pale:gold,6)
      }
      mirror(()=>{line('M92 347H158M102 373H145M93 525H162',gold,8); jewel(121,434,18)})
      coin(200,202,.95); coin(119,292,1); coin(281,292,1); break
    case 4:
      moon(198,175,61); hills(355)
      path('M63 531V316Q64 247 122 247H276Q339 247 339 317V531Z',wash(0,259,0,530,bronze,ink,sky),gold,4)
      line('M75 277H321M78 434H320M75 502H323',bronze,3)
      line('M62 372H335M109 269V531M289 269V531',gold,11)
      mirror(()=>{coin(81,316,.86); coin(81,453,.86)})
      path('M168 339H232V400L200 429L168 400Z',gold,bronze,3); dot(200,369,13,ink); line('M200 368V402',ink,9); break
    case 5:
      path('M87 416V227Q92 169 200 110Q305 169 312 228V416Z',wash(0,163,0,428,bronze,enamel,sky),gold,6)
      line('M200 123V419M87 319H311M91 236H302M96 408L308 216M92 214L307 411',gold,3)
      for(let i=0;i<5;i++) coin(i===0 ? 200:i%2?148:251,i===0?182:i<3?276:370,.74)
      path('M0 452Q101 415 224 439Q333 460 420 424L413 609H0Z',wash(0,439,0,597,pearl,'#609f9d',sky),gold)
      for(let i=0;i<6;i++) oval(120+(i%2)*39+i*14,567-18*i,7,12,sky,pale,1)
      for(let j=0;j<49;j++) star(39+329*t.rand(),121+t.rand()*379,2+t.rand()*9,pearl,6)
      break
    case 6:
      sun(200,205,77); hills(440); scales(200,358,1.31)
      mirror(()=>{ coin(113,341,.57); coin(126,478,.71); coin(54,499,.7) })
      break
    case 7:
      hills(317); tree(200,545,1.29)
      for (const [x,y] of [[116,191],[197,159],[277,204],[81,287],[176,261],[277,302],[147,364]]) coin(x,y,.79)
      path('M274 462Q316 400 342 470L307 552L250 534Z',enamel,pale,3); line('M301 461L273 292',gold,7)
      garden(591,6); break
    case 8:
      sun(257,212,72); hills(302)
      path('M44 282L358 264L393 563H0Z',wash(234,268,246,576,bronze,ink,bronze),pale,4)
      for(let j=0;j<14;j++) line(`M20 ${293+21*j}l364 -19`,'#fbce8b88',2)
      for(let j=0;j<8;j++) coin(82+77*(j%4),324+92*Math.floor(j/4)-4*(j%4),.68)
      at(207,511,.89,70,()=> {
        path('M-10 -116H10V127H-10Z',bronze,pale,3)
        path('M-77 -119H82L64 -75H-77Z',enamel,gold,3); line('M-60 -117V-75M-46 -117V-75',gold,4)
      }); break
    case 9:
      hills(360); birds(107,235); garden(553,9)
      t.wing(213,324,.96,-7); t.wing(212,313,-.62,-9)
      path('M142 382Q145 311 188 292Q188 240 247 253Q285 258 271 286L246 276Q263 324 234 367L213 364L160 434L177 381Z',wash(144,382,241,269,sky,light,pearl),gold,3)
      dot(235,267,5,ink)
      for(let j=0;j<9;j++) { const a=j*Math.PI*2/9; coin(200+127*Math.sin(a),335-196*Math.cos(a),.73) }
      break
    case 10:
      hills(454); tree(190,549,1.36); cottage(t,252,535,.55)
      for (let row=0;row<4;row++) for(let col=0;col<=row;col++) coin(200+82*(col-row/2),152+83*row,.73)
      break
  }
}

function portrait(t,suit,n) {
  const {path,line,dot,oval,at,mirror,star,jewel,leaf,flower,rays,sun,moon,sea,hills,garden,birds,
    robe,horse,tree,face,wand,cup,sword,coin,ink,gold,pale,enamel,light,jade,coral,pearl,bronze,sky,iris} = t
  // Each member of the court has a specific occupation and accompanying creature/attribute.
  if (n===11) {
    switch(suit) {
      case 0: // Tender of the flame
        hills(347); sun(274,205,57); robe(132,281,1.26,'page',-15)
        wand(288,382,1.84,9); leaf(287,380,1.44,-54); fire(t,286,507,.8); garden(603,6); break
      case 1: // Messenger from the deep
        moon(209,170,44); sea(402); robe(129,279,1.12,'page',-11)
        for(let j=0;j<10;j++) dot(291+36*Math.sin(j*1.9),328-j*12,j%4+3,null,pale,1.7)
        fish(t,274,264,-.75,28); cup(259,389,1.29); break
      case 2: // Kite and crosswind
        hills(372); birds(109,197); robe(251,320,-1.14,'page',-16)
        for(let j=0;j<4;j++) line(`M42 ${204+j*15}Q149 ${170+j*13} 344 ${221+j*14}`,pale,1.7)
        path('M185 159L243 117L300 156L259 201Z',enamel,pale,2)
        line('M185 159L300 156 M243 117L259 201C278 243 63 186 70 318',gold,3)
        sword(131,367,1.68,-19); break
      case 3: // Student in an orchard
        tree(221,528,1.23); robe(150,312,1.15,'page',15); rays(267,408,68,24,18)
        coin(267,408,1.22); garden(579,9); break
    }
    return
  }
  if (n===12) {
    switch(suit) {
      case 0:
        sun(142,245,111); hills(393); robe(132,228,.88,'knight',5)
        horse(212,421,1.37,gold); wand(288,293,1.27,29); fire(t,299,548,1.26); fire(t,107,560,.92); break
      case 1:
        moon(200,189,72); sea(421); robe(263,295,-.88,'knight',20)
        horse(191,480,-1.22,light); cup(100,321,1.31); fish(t,294,542,.61,-26); break
      case 2:
        birds(250,176); hills(318,true); robe(135,248,.99,'knight',28)
        horse(226,440,1.52,pearl); sword(253,265,1.48,43)
        for(let i=0;i<5;i++) line(`M34 ${182+i*21}l131 -47`,pale,2.5)
        break
      case 3:
        hills(289); sun(120,215,56); robe(233,229,-1.02,'knight',-14)
        horse(183,401,-1.24,bronze); coin(111,326,1.15)
        for(let j=0;j<6;j++) line(`M${49+j*60} 532l-8 54M${83+j*54} 507l-18 71`,pale,3)
        garden(582,8); break
    }
    return
  }
  if (n===13) {
    switch(suit) {
      case 0: // Sunflower canopy
        rays(191,252,107,32,26); flower(191,252,122,gold,17); dot(191,252,80,enamel,gold,3)
        robe(167,274,1.25,'queen',-7); wand(300,341,1.81,7)
        for(let i=0;i<4;i++) flower(56+i*94,520+32*Math.sin(i*5),38,gold,12)
        break
      case 1: // Conch and pearls
        moon(275,200,58,15); sea(388); robe(140,284,1.14,'queen',25)
        for(let j=0;j<13;j++) at(257,410,.78,j*13-78,()=>{
          path('M0 0Q-34 -121 0 -164Q34 -130 0 0Z',enamel,gold,2.7)
          dot(0,-139,6,pearl)
        })
        cup(256,413,1.4); dot(259,332,19,pearl,gold,3); break
      case 2: // Mend the torn sky
        moon(137,171,50); hills(444,true); birds(297,178,.9); robe(238,273,-1.3,'queen',-4)
        sword(103,321,1.59,-5)
        for(let i=0;i<7;i++) line(`M16 ${460+i*13}C118 ${410+i*14} 174 ${533+i*13} 365 ${458+i*12}`,pale,2)
        break
      case 3: // Harvest basket
        hills(227); tree(218,540,1.26); robe(157,268,1.29,'queen',19)
        for(let j=0;j<5;j++) {
          const x=155+j*40,y=440-j*19
          line(`M237 554L${x} ${y}`,gold,2)
          for(let i=0;i<5;i++) leaf(x,y+i*14,.56,i%2?44:-44,gold)
        }
        coin(249,457,1.43); garden(595,7); break
    }
    return
  }
  switch(suit) {
    case 0: // Fire salamander
      fire(t,202,337,1.71); hills(421); robe(214,288,-1.26,'king',3)
      wand(101,352,1.68,-5)
      at(195,496,1,0,()=> {
        path('M-95 26C-46 -113 47 77 113 -46Q65 83 -42 -2C-53 11 -77 27 -95 26Z',coral,pale,4)
        line('M-25 -8L-31 20L-64 34M-9 -15L-9 -46L20 -58 M56 15L67 44L91 33 M48 -6L72 -33L49 -55',gold,6)
        dot(-62,4,5,ink)
      }); break
    case 1:
      moon(199,186,65,-90); sea(346); t.vessel(302,363,.56)
      robe(145,292,1.06,'king',-5); cup(264,400,1.24); fish(t,174,510,-1.36,-8)
      break
    case 2:
      hills(359,true); mirror(()=>t.wing(35,336,.91,16)); robe(235,273,-1.15,'king',-6)
      sword(130,317,1.89,1); birds(264,136,.71); star(133,137,29,pale,8); break
    case 3:
      tree(204,554,1.35); robe(183,266,1.32,'king',14)
      mirror(()=>{
        for(let i=0;i<4;i++) leaf(111,183+i*36,1,i%2 ? 52:-52,i%2 ? light:jade)
        for(let i=0;i<10;i++) dot(99+28*Math.sin(i*2.4),239+i*10,14,i%2 ? iris:'#633887',gold,2)
      }); coin(256,440,1.51); line('M136 538H306',gold,8); break
  }
}
