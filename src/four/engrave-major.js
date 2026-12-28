// Twenty-two fables. The silhouette, not the cartouche, must tell the story.
export function major(t,id) {
  const {ink,sky,dusk,enamel,light,gold,pale,pearl,bronze,jade,iris,lapis,coral,
    path,line,dot,oval,wash,at,mirror,ring,star,jewel,flower,leaf,rays,sun,moon,birds,
    hills,sea,garden,wand,cup,sword,coin,face,robe,crown,wing,horse,scales,lantern} = t

  function halo(x,y,r) {
    rays(x,y,r+4,40,38)
    dot(x,y,r,wash(x,y-r,x,y+r,dusk,light,enamel),gold,3)
    dot(x,y,r-6,null,pale,1.5)
  }
  function tower(x,y,s) {
    at(x,y,s,0,() => {
      path('M-65 231L-41 1H41L65 231Z',wash(-52,0,56,0,sky,dusk,sky,ink),pale,3)
      for (let j=0;j<9;j++) {
        const w=41+j*2.5
        line(`M${-w} ${j*25}h${2*w}m-29 0v25m-40 -25v25`,bronze,1.6)
      }
      for (let j=0;j<3;j++) at(0,44+j*61,1,0,()=>path('M-11 21V-13L0 -25L11 -13V21Z',j%2?ink:gold,pale,2))
      path('M-48 16V-38H-27V-19H-8V-38H8V-19H27V-38H48V16Z',enamel,gold,3)
      line('M-51 10H51',pale,5)
    })
  }
  function book(x,y,s) {
    at(x,y,s,0,() => mirror(() => {
      path('M0 0Q51 -36 111 -28L127 62Q59 55 0 80Z',enamel,pale,3)
      path('M0 -6Q38 -35 95 -43L113 49Q42 43 0 74Z',wash(0,0,105,0,bronze,pale,pearl),gold,2)
      for(let i=0;i<6;i++) line(`M13 ${i*10}q27 -20 ${63+i*3} -24`,bronze,2.6)
    },0))
  }
  switch(id) {
    case 0: { // The wanderer and the white fox on the headland
      sun(275,195,52); birds(88,175); sea(403)
      path('M0 464Q66 439 220 460L111 500L148 609H0Z',ink,pale,3)
      for (let j=0;j<8;j++) line(`M${182-18*j} 466q-86 39 -58 101`,bronze,2)
      path('M113 322L89 422L149 444L103 447L55 424L83 302Z M148 321L184 399L231 406L165 412L120 356Z',sky,pale,3)
      at(127,240,.78,-10,() => {
        path('M-42 5Q-27 64 -109 116Q-39 170 68 115L26 18Z',wash(-75,144,6,31,enamel,light,jade),pale,3)
        for(let i=0;i<6;i++) line(`M-2 53Q-19 90 ${-76+24*i} 122`,gold,2)
        face(0,-31,.9,'page',-22)
        path('M-30 42Q-4 102 89 71L132 47L98 39L53 46L20 20',enamel,pale,3)
        line('M-92 -33L137 80',pale,6); flower(126,35,17,pearl)
        path('M-76 -24C-124 -27 -116 46 -70 32Q-32 12 -76 -24Z',coral,gold,3)
      })
      path('M76 521C15 507 52 447 43 419Q93 468 70 493L106 472L121 424L142 444L169 425L176 451L211 466L157 488L158 532Z',pearl,gold,3)
      dot(164,461,3.6,ink); dot(208,465,4,ink); garden(570,6); break
    }
    case 1: {
      halo(178,274,96)
      robe(176,275,1.04,'page',-8)
      const infinity = 'M200 149C129 74 99 201 166 171C190 161 214 121 244 123C298 131 256 214 200 149Z'
      line(infinity,ink,11); line(infinity,pale,6)
      wand(302,325,1.05,9); star(319,215,28,pearl,8)
      path('M7 490H393L351 575H50Z',enamel,gold,4); line('M32 507H373',pale,4)
      cup(93,448,.76); coin(192,453,.8); sword(241,535,1.03,86)
      break
    }
    case 2: {
      mirror(() => {
        path('M103 128H158V591H103Z',wash(104,0,156,0,ink,lapis,ink),gold,2)
        for(let i=0;i<4;i++) line(`M${113+i*12} 173V555`,gold)
        line('M94 160H165M94 170H165',pale,5); flower(130,130,26,light)
      })
      moon(201,158,51,-90); halo(180,307,74); robe(180,307,1.06,'maid',17)
      book(198,448,1.15); star(198,492,28,gold,6); jewel(198,492,8,lapis); break
    }
    case 3: {
      hills(350); halo(175,254,104); robe(164,266,1.24,'queen',10)
      for (let j=0;j<5;j++) {
        const x=218+20*j,y=365-69*Math.sin(j*.73)
        line(`M258 472Q226 417 ${x} ${y}`,pale,3)
        leaf(x,y+55,.95,j%2 ? 65 : -50); flower(x,y,25+j,[coral,gold,iris][j%3],7)
      }
      garden(573,10); break
    }
    case 4: {
      sun(279,186,57); hills(245,true)
      path('M58 572V255L95 190L132 255H265L305 190L340 255V574Z',sky,bronze,6)
      mirror(() => {
        line('M92 501V270L105 241L118 270V501',gold,3); jewel(105,271,10)
        dot(115,503,40,enamel,gold,4); line('M115 504C96 482 144 474 138 514C121 566 49 493 109 458',pale,5)
      })
      robe(173,283,1.05,'king'); dot(294,388,43,enamel,gold,4)
      line('M295 369V313M274 339H314',pale,6); star(294,388,32); break
    }
    case 5: {
      halo(192,291,123); robe(177,304,1.06,'priest')
      mirror(() => at(2,474,1,44,() => {
        line('M0 -122V72H28V49H18V33H0',ink,17)
        line('M0 -122V72H28V49H18V33H0',gold,10)
        dot(0,-135,26,enamel,pale,5); star(0,-135,19)
      }))
      book(200,534,.78); break
    }
    case 6: {
      sun(200,194,52); hills(390)
      wing(190,256,-1.16,10); wing(210,256,1.16,-10)
      robe(92,321,1.49,'maid',-9); robe(303,320,-1.4,'maid',11)
      line('M200 617C144 552 222 483 200 413',ink,13); line('M200 617C144 552 222 483 200 413',pale,5)
      leaf(190,509,1.5,-58); leaf(196,469,1.2,58)
      flower(200,420,55,coral,8); flower(200,420,33,gold,7); jewel(200,420,12)
      break
    }
    case 7: {
      halo(200,230,93); robe(187,211,.93,'knight')
      path('M40 356H360L300 564H98Z',wash(0,346,0,568,enamel,sky),pale,4)
      line('M40 380H360M50 400H350',gold,6)
      horse(118,436,-1,pearl); horse(282,436,1,lapis)
      dot(200,498,69,ink,pale,4); dot(200,498,55,enamel,gold,3)
      ring(12,200,498,()=>line('M0 -64V0',gold,4)); jewel(200,498,20); break
    }
    case 8: {
      halo(146,237,85); robe(141,247,1.24,'maid',27)
      at(255,416,1,0,() => {
        ring(25,0,0,i=>{
          at(0,-36,i%2?.96:1.08,-14,()=>path('M0 0Q-45 -49 -11 -103Q36 -87 0 0Z',wash(0,0,0,-100,coral,bronze,gold),pale,2))
        })
        path('M-62 -5Q-80 -39 -72 -68L-36 -53Q0 -74 36 -53L72 -68Q80 -39 62 -5Q60 12 19 58H-21Q-60 12 -62 -5Z',wash(-47,-59,27,50,bronze,gold,pale),ink,3)
        mirror(()=> {
          line('M12 22Q18 -7 9 -19Q34 -36 48 -14 M16 -7Q34 -6 40 -17',ink,4)
          oval(19,36,22,19,pearl,bronze,2); dot(21,32,2,ink); dot(26,40,2,ink)
        },0)
        path('M-20 15H20Q8 43 0 39Q-8 43 -20 15Z',ink,null)
      })
      line('M174 292Q193 345 250 319L297 303L267 285L231 289L222 260',pale,10)
      garden(593,8); break
    }
    case 9: {
      moon(273,156,44); hills(365,true)
      robe(138,272,1.28,'sage',13); lantern(281,380,1.25)
      line('M68 575L93 373',gold,9); jewel(93,366,16)
      break
    }
    case 10: {
      sun(194,159,46); sea(460)
      mirror(()=>{ wing(59,339,.78,20); wing(56,408,.84,99) })
      dot(200,351,155,ink,pale,5); dot(200,351,139,enamel,gold,4); dot(200,351,108,sky,gold,5)
      ring(12,200,351,i=>{
        path('M0 -108L11 -37L0 -11L-11 -37Z',i%2 ? gold : light,pale,2)
        if(i%3)star(0,-124,13,pale,6); else jewel(0,-124,10,jade)
        for(let j=0;j<4;j++) at(0,0,1,7.5*j,()=>line('M0 -148V-143',pale,2))
      })
      dot(200,351,56,enamel,pale,4); moon(200,351,42)
      break
    }
    case 11: {
      halo(145,246,86); robe(142,251,1.18,'queen',-6)
      path('M104 236Q142 259 193 242L197 259Q143 276 91 250Z',coral,pale)
      sword(295,299,1.58,5); scales(200,465,1.15); break
    }
    case 12: {
      hills(436); mirror(()=> {
        line('M165 73Q78 188 0 158',bronze,17); line('M165 66Q78 179 0 151',pale,3)
        for(let j=0;j<6;j++) leaf(49+j*15,159-j*j*1.9,1,j*18+51,j%2 ? jade : gold)
      })
      line('M200 158V251',pale,6); line('M200 271L139 224L200 206',light,20)
      halo(200,435,75)
      at(202,430,.83,180,() => {
        robe(0,0,.74,'maid'); line('M-75 210H75 M-58 226H58',gold,6)
      }); break
    }
    case 13: {
      moon(192,178,55); hills(410)
      mirror(()=> {
        path('M0 349C102 292 95 178 164 224C193 258 144 364 73 367Q182 401 101 503Q25 530 0 377Z',wash(0,380,126,242,sky,enamel,light),pale,4)
        for(let j=0;j<6;j++) {
          line(`M8 356Q${118-j*14} 359 ${157-j*3} ${256+j*14} M9 373Q${84+j*8} ${364+j*20} ${47+j*10} 484`,gold,2)
        }
        dot(128,266,23,ink,pale,3); star(128,266,21); jewel(86,438,14)
        line('M0 355Q18 292 58 305',gold,3)
        path('M0 548Q-6 472 40 490Q31 578 0 575Z',ink,gold,2)
        line('M3 562L30 518M7 571L29 541',bronze,2)
      }); oval(200,370,11,53,ink,gold,3); jewel(200,344,12); garden(595,8); break
    }
    case 14: {
      sun(202,190,52); sea(408)
      mirror(()=>wing(21,322,1.02,17)); robe(198,270,.95,'maid',16)
      cup(104,339,1.08,55)
      path('M138 277C240 297 175 470 284 458L279 476C149 479 214 308 138 292Z',jade,pearl,3)
      line('M149 289C226 310 176 461 282 466',pale,3); cup(281,513,1.08,-13); break
    }
    case 15: {
      halo(201,290,108)
      mirror(()=>{
        path('M-10 296C-4 191 88 100 145 189C187 300 75 277 104 211Q127 266 136 216C130 136 34 204 56 281Z',wash(0,149,117,270,gold,bronze,ink),pale,3)
        path('M0 245Q48 239 102 304L88 371L15 428L0 431Z',sky,gold,2)
        path('M6 303L63 308Q45 359 6 303Z',gold,null); dot(34,318,8,ink)
        line('M7 363L61 399 M35 262L89 300',pale,4)
        for(let j=0;j<7;j++) at(16+j*28,504-4*j*j,.98,67-j*7,()=> oval(0,0,j%2?8:14,23,null,gold,6))
      })
      star(200,240,40,coral,5,.45,180); jewel(200,371,17,coral)
      line('M235 460C305 331 136 364 153 471',gold,13)
      path('M143 452H257V559H143Z',enamel,pale,4); dot(200,490,15,ink); path('M200 489L184 530H216Z',ink,null); break
    }
    case 16: {
      sea(448); at(214,288,1,13,()=>tower(0,0,1.34))
      at(300,196,1,32,()=>crown(0,0,1.11))
      const bolt='M250 69L100 251L169 239L107 361L188 298L152 459L258 258L185 282L263 176L167 218Z'
      path(bolt,gold,pale,6); line('M228 104L134 237L211 209L146 326',pearl,7)
      for(let i=0;i<13;i++) jewel(i%2 ? 70+t.rand()*47:275+t.rand()*49,270+t.rand()*227,3+8*t.rand(),i%2 ? coral : light)
      break
    }
    case 17: {
      rays(200,245,109,48,36); sea(401)
      star(200,245,127,pale,8); star(200,245,98,gold,8); star(200,245,67,light,8); jewel(200,245,21,lapis)
      for(let j=0;j<7;j++) star(46+j*50,336+56*Math.sin(j/6*Math.PI),17,pearl,6)
      for(let j=0;j<11;j++) star(200+15*Math.sin(j),411+j*14,19-j,gold)
      cup(76,475,.93,51); cup(324,475,.93,-51); break
    }
    case 18: {
      rays(200,232,103,42,29); moon(200,232,93,25); hills(340)
      tower(70,307,.86); tower(330,307,.86)
      path('M149 588Q263 528 172 442Q149 411 201 368Q180 410 217 434Q298 517 248 588 M188 491Q261 451 222 401Q291 467 225 504Z',light,gold,3)
      mirror(()=>{
        path('M182 591Q148 519 152 442L131 398L109 430L63 389L43 437L94 489Q109 574 77 590Z',sky,pale,3)
        line('M94 489L129 453M120 473L133 529L97 554',gold,3); dot(104,453,6,gold)
      }); break
    }
    case 19: {
      sun(200,299,125); birds(84,154,.7); sea(361)
      // Bronze fingers at the coast, with the rising disc between thumb and index.
      path('M124 617C134 549 108 527 111 483L91 388Q83 361 99 365L141 457L129 339Q129 321 146 331L171 434L172 307Q184 284 194 309L201 430L223 318Q237 301 245 326L238 455Q261 410 305 394Q327 393 311 409Q258 450 237 533L241 589Z',wash(98,400,287,376,ink,'#5b9f84',jade,sky),pale,3)
      line('M148 478Q191 485 225 461 M213 470Q171 509 180 557 M138 464L157 479M169 439L175 465M202 436L192 457 M143 513L185 541',ink,3)
      garden(602,7); break
    }
    case 20: {
      mirror(()=>wing(8,301,1.1,14)); halo(158,257,70); robe(142,262,1,'maid')
      path('M178 274L184 261Q295 346 343 294L272 440Q295 368 178 274Z',wash(259,306,206,369,bronze,gold,pale,bronze),pale,3)
      at(312,373,1,24,()=> oval(0,0,22,81,bronze,gold,4))
      line('M200 291C198 342 257 387 268 357C281 329 208 288 222 363',gold,6)
      for(let j=0;j<5;j++) { leaf(73+j*63,548,.79,30-j*18,jade); star(64+j*66,475+36*Math.sin(j),25,gold,6) }
      break
    }
    case 21: {
      oval(200,343,138,210,wash(100,127,308,523,sky,light,enamel,ink),pale,3)
      for(let j=-2;j<=2;j++) {
        oval(200,343,62+27*j,210,null,gold,2); oval(200,343+j*58,136-9*j*j,28,null,pale,1.8)
      }
      halo(187,256,62); robe(180,261,.84,'maid',-17)
      line('M96 335C186 273 300 305 298 354C299 398 71 385 111 466Q207 539 321 435',pale,15)
      for(let j=0;j<34;j++) {
        const a=2*Math.PI*j/34
        at(200+139*Math.sin(a),343-208*Math.cos(a),.88,360*j/34,()=>{
          leaf(0,0,1,49,j%2 ? jade : gold); leaf(0,0,.86,118,j%2 ? enamel : jade)
          dot(0,0,5,coral,pale)
        })
      }
      mirror(()=>{ star(111,164,22); star(117,519,22) }); flower(200,549,36,coral,8); break
    }
  }
}
