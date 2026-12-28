// Only these five public motifs cross the boundary from a reading. No DOM
// scraping, natal data, question, private interpretation or link is serialized.
const themes={
 시작:['먼저 내딛는 한 걸음','이번 주에 10분만 해 볼 일을 정해요.'],관계:['마음을 건네는 연습','생각난 사람에게 먼저 안부를 물어요.'],돌봄:['나를 위한 여백','일정 한 칸을 비우고 충분히 쉬어요.'],정돈:['가벼워지는 하루','오늘 내려놓을 일 하나를 골라요.'],성장:['천천히 깊어지는 뿌리','한 달 동안 반복할 작은 연습을 골라요.']
}
const actions={
 astro:['미뤄 둔 생각을 말로 꺼내 보세요.','내 마음을 한 문장으로 전해 보세요.','기운이 돌아오는 시간을 기록해 보세요.','하루의 리듬을 단순하게 바꿔 보세요.','배운 것을 내 말로 설명해 보세요.'],
 yi:['주변이 조용해질 때 작게 시도해 보세요.','대답하기 전에 한 번 더 물어보세요.','급한 결정을 하룻밤 묵혀 보세요.','막힌 일은 순서를 바꿔 다시 살펴보세요.','바뀐 상황에 맞게 속도를 조절해 보세요.'],
 tarot:['가장 작은 선택부터 직접 해 보세요.','상대가 바라는 도움을 먼저 물어보세요.','내가 좋아한 순간을 하루 한 줄 남겨요.','손에 쥔 일 중 하나를 먼저 마쳐 보세요.','익숙한 일에 다른 방법을 써 보세요.'],
 saju:['일상에 작은 변화를 하나 들여 보세요.','잘하는 일을 주변과 나눠 보세요.','무리한 날 다음엔 쉬는 시간을 두세요.','늘어난 약속을 지금의 여력과 견줘 봐요.','잘하는 일과 낯선 연습의 균형을 찾아요.']
}
const pair={
 '시작관계':'함께할 사람과 첫 약속을 잡아 봐요.', '시작돌봄':'쉴 틈을 남겨 두고 작게 시작해요.', '시작정돈':'한 가지를 비우고 새 일을 들여요.', '시작성장':'작은 첫걸음을 꾸준한 습관으로 만들어요.',
 '관계돌봄':'내 마음도 상대의 마음만큼 살펴요.', '관계정돈':'서로 편안한 약속의 선을 정해 봐요.', '관계성장':'같이 배우고 싶은 사람을 찾아봐요.', '돌봄정돈':'할 일을 덜어 내고 내 시간을 되찾아요.', '돌봄성장':'지치지 않는 만큼씩 연습해요.', '정돈성장':'하던 일을 마치고 배운 것을 남겨요.'
}
export function weave(sites,completed){
 const keys=Object.keys(themes)
 const notes=sites.map(s=>{
  const k=completed[s.id]?.theme
  if(!keys.includes(k))throw Error('결과를 완성해 주세요.')
  return {id:s.id,label:s.name,theme:k,advice:actions[s.id][keys.indexOf(k)],color:s.color}
 })
 const count=k=>notes.filter(n=>n.theme===k).length,order=keys.filter(count).sort((a,b)=>count(b)-count(a)),[one,two]=order
 const bridge=two?pair[keys.filter(k=>[one,two].includes(k)).join('')]:themes[one][1]
 const tied=count(one)===count(two),allDifferent=count(one)===1
 const heading=allDifferent?'네 방향, 하나의 나':tied?`${one}${one==='관계'?'와':'과'} ${two} 사이`:themes[one][0]
 const reason=allDifferent?'네 가지 단서가 모두 달라요. 가장 끌리는 두 방향에서 시작해 보세요.':tied?`두 곳씩 ${one} · ${two}에 주목했어요.`:`네 곳 중 ${count(one)}곳에서 ‘${one}’ 이야기가 나왔어요.`
 return {heading,reason,notes,bridge}
}
function paint(c,{heading,notes,bridge}){
 c.width=1080;c.height=1440;const g=c.getContext('2d'),gold='#efd29b',light='#fff3db'
 const ink=g.createLinearGradient(0,0,260,1440);ink.addColorStop(0,'#0d2134');ink.addColorStop(.37,'#1b414a');ink.addColorStop(.8,'#122536');ink.addColorStop(1,'#0c1b2b');g.fillStyle=ink;g.fillRect(0,0,1080,1440)
 let seed=20270101;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2)}
 const label=(x,y,size,text,color=light,align='center',w=900)=>{g.fillStyle=color;g.textAlign=align;g.font=`${size>40?'700':'500'} ${size}px ${size>50?'AppleMyungjo,Batang,serif':'system-ui,sans-serif'}`;g.fillText(text,x,y,w)}
 g.strokeStyle=gold;g.lineWidth=1.8;g.strokeRect(36,36,1008,1368);g.strokeRect(46,46,988,1348)
 for(let i=0;i<285;i++){g.fillStyle=`rgba(255,232,189,${rnd()*.65})`;circle(75+rnd()*930,75+rnd()*410,.3+rnd()*2.3);g.fill()}
 label(540,123,29,'호 미 곶    ·    네   가 지   운 세',gold)
 g.save();g.beginPath();g.rect(70,155,940,325);g.clip()
 for(let i=0;i<153;i++){
  const a=Math.PI*(1+i/152);g.strokeStyle=i%6?'#ffda952f':'#ffe5b476';g.lineWidth=i%6?1.3:2.8;g.beginPath();g.moveTo(540+109*Math.cos(a),413+109*Math.sin(a));const r=(i%6?173:200)+rnd()*50;g.lineTo(540+r*Math.cos(a),413+r*Math.sin(a));g.stroke()
 }
 const sun=g.createLinearGradient(0,310,0,440);sun.addColorStop(0,'#fff8d3');sun.addColorStop(1,'#f19662');g.fillStyle=sun;circle(540,413,99);g.fill()
 for(let i=0;i<12;i++){
  g.fillStyle=i<4?'#254752':'#1a3d48';g.strokeStyle=i%3?'#8ab1a988':'#e9cb8ea6';g.lineWidth=2;g.beginPath();for(let x=0;x<1080;x+=4)g.lineTo(x,393+10*i+Math.cos(x*.018+i*.8)*5+Math.sin(x*.029+i*.5)*7);g.stroke();g.lineTo(1080,550);g.lineTo(0,550);g.fill()
 }
 for(let i=0;i<33;i++){g.fillStyle='#fcd597a0';g.fillRect(490+rnd()*78,399+rnd()*84,8+rnd()*80,2)}g.restore()
 label(540,555,50,'2 0 2 7',gold);label(540,659,76,heading);label(540,730,37,bridge)
 for(let i=0;i<notes.length;i++){
  const n=notes[i],y=790+i*130;g.fillStyle='#f6e1ba36';g.fillRect(105,y,870,1.5)
  g.save();g.translate(145,y+63);g.rotate(.785);g.strokeStyle=n.color;g.lineWidth=3;g.strokeRect(-14,-14,28,28);g.fillStyle=n.color;g.fillRect(-5,-5,10,10);g.restore()
  label(197,y+52,29,n.label+'   /   '+n.theme,n.color,'left');label(197,y+102,36,n.advice,light,'left',774)
 }
 label(540,1358,24,'새해마을 2     ·     내일을 정하는 건 나의 선택',gold)
 for(let i=0;i<90000;i++){g.fillStyle=rnd()>.5?'#fffcea0a':'#0a0d180c';g.fillRect(rnd()*1080,rnd()*1440,2,2)}
}
export function summary(body,sites,completed){
 const publicNote=weave(sites,completed)
 body.innerHTML=`<div class="rPoster"><canvas aria-label="공유될 종합 운세 카드"></canvas></div><section class="rPaper"><div class="eyebrow">공개용 미리보기</div><h2></h2><p></p><p class="hint">보이는 그림 한 장만 저장하거나 공유해요. 입력한 정보·질문·상세 풀이는 담지 않아요.</p><div class="stack"><button class="prime" id="rSave" disabled>이미지 저장</button><button id="rShare" disabled>이 그림만 공유</button><div id="rMessage" role="status" class="hint"></div></div><details><summary>네 가지 조언 읽기</summary></details></section>`
 const canvas=body.querySelector('canvas'),panel=body.lastElementChild,msg=panel.querySelector('#rMessage'),save=panel.querySelector('#rSave'),share=panel.querySelector('#rShare')
 panel.querySelector('h2').textContent=publicNote.heading;panel.querySelector('p').textContent=publicNote.reason+' '+publicNote.bridge
 for(const n of publicNote.notes){const p=document.createElement('p');p.textContent=`${n.label} · ${n.theme} — ${n.advice}`;panel.querySelector('details').append(p)}
 paint(canvas,publicNote);let url,gone=false
 canvas.toBlob(blob=>{
  if(gone||!blob)return
  const file=new File([blob],'homigot-2027.png',{type:'image/png'});url=URL.createObjectURL(blob)
  function download(){const a=document.createElement('a');a.href=url;a.download=file.name;panel.append(a);a.click();a.remove();msg.textContent='저장이 막히면 그림을 길게 눌러 간직하세요.'
   if(canvas.isConnected){const pic=new Image();pic.src=url;pic.alt='호미곶 종합 운세 카드';pic.style.cssText='width:100%;height:100%;min-height:0;object-fit:contain;-webkit-touch-callout:default';canvas.replaceWith(pic)}
  }
  save.disabled=share.disabled=false;save.onclick=download
  share.onclick=async()=>{
   try{
    if(navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({files:[file]});msg.textContent='공유 창을 닫았어요.';return}
    msg.textContent='여기서는 파일 공유가 지원되지 않아요. 이미지를 저장한 뒤 메신저에서 선택해 주세요.'
   }catch(e){msg.textContent=e.name==='AbortError'?'공유를 취소했어요.':'공유를 열지 못했어요. 이미지 저장을 이용해 주세요.'}
  }
 },'image/png')
 return ()=>{gone=true;if(url)URL.revokeObjectURL(url)}
}
