import {chart} from './calendar.js'
// Approximate city centres, never geolocate or query an online place search.
const places=[
 ['서울',37.5665,126.978],['부산',35.18,129.0756],['인천',37.4563,126.7052],['포항',36.019,129.343],['경주',35.856,129.225],['대구',35.871,128.601],['광주',35.16,126.85],['대전',36.35,127.385],['울산',35.539,129.312],['세종',36.48,127.289],['수원',37.263,127.029],['전주',35.824,127.148],['청주',36.642,127.489],['춘천',37.882,127.73],['강릉',37.752,128.876],['제주',33.5,126.531],
 ['도쿄',35.68,139.69,'Asia/Tokyo'],['베이징',39.904,116.41,'Asia/Shanghai'],['상하이',31.23,121.47,'Asia/Shanghai'],['타이베이',25.034,121.56,'Asia/Taipei'],['홍콩',22.32,114.17,'Asia/Hong_Kong'],['방콕',13.756,100.50,'Asia/Bangkok'],['하노이',21.03,105.84,'Asia/Ho_Chi_Minh'],['싱가포르',1.352,103.82,'Asia/Singapore'],['델리',28.61,77.21,'Asia/Kolkata'],['런던',51.51,-.128,'Europe/London'],['파리',48.85,2.35,'Europe/Paris'],['베를린',52.52,13.41,'Europe/Berlin'],['뉴욕',40.713,-74.006,'America/New_York'],['로스앤젤레스',34.052,-118.244,'America/Los_Angeles'],['토론토',43.65,-79.38,'America/Toronto'],['시드니',-33.87,151.21,'Australia/Sydney']]
export function form(panel,shared,callback,id){
 const astro=id==='astro',prev=shared[id]??shared.last??{}
 panel.innerHTML=`<div class="eyebrow">${astro?'황도 위의 열 천체':'네 기둥과 오행'}</div><h2>${astro?'태어난 날의 하늘':'여덟 글자로 읽는 한 해'}</h2>
 <div class="stack birthBox" spellcheck="false">
 <label>달력<select id="rCalendar" autocomplete="off"><option value="solar">양력</option><option value="lunar">한국 음력 · 평달</option><option value="leap">한국 음력 · 윤달</option></select></label>
 <label>생년월일<input id="rDate" type="text" autocomplete="off" inputmode="numeric" maxlength="10" placeholder="연도 4자리 월·일 2자리"></label>
 <div class="line"><label>태어난 시각<input id="rTime" type="time" autocomplete="off"></label><label><input type="checkbox" id="rUnknown"> 시각 모름</label></div>
 <label>출생지<select id="rCity" autocomplete="off"><option value="">도시를 선택하세요</option>${places.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}<option value="manual">다른 지역 · 직접 입력</option></select></label>
 <div id="rGeo" class="stack" hidden><div class="line"><label>위도 (북 +)<input type="number" step="any" id="rLat" autocomplete="off" placeholder="37.56"></label><label>경도 (동 +)<input type="number" step="any" id="rLon" autocomplete="off" placeholder="126.98"></label></div><label>시간대 (IANA)<input id="rZone" type="text" autocomplete="off" autocapitalize="off" placeholder="Asia/Seoul" list="rZones"></label><datalist id="rZones"></datalist></div>
 <div class="hint" id="rPlace"></div><div class="fault" id="rFault" aria-live="polite" hidden></div>
 <button class="prime" id="rRead">${astro?'천구의 열기':'두루마리 펼치기'}</button>
 <details><summary>계산법과 개인정보</summary><p>현지의 출생 기록을 입력하세요. 한국 음력은 한국 달력으로 양력 날짜를 환산합니다. 도시 중심 좌표와 기기 시간대 자료로 당시 표준시·서머타임을 적용해요.</p><p>${astro?'열대 황도대의 지심 황경을 사용해요. 시각을 모르면 하루의 범위를 보고 상승궁은 풀지 않아요.':'입춘부터 새해, 절입부터 새달로 보고 현지 민간시 자정에 날짜를 바꿔요. 시각을 모르면 시주와 불확실한 경계는 비워요.'}</p><p>같은 탭의 두 체험에서만 입력을 이어 써요. 직접 지우거나 새로고침하면 사라지고 서버로 보내지 않아요.</p></details></div>`
 const get=s=>panel.querySelector('#r'+s),controls=['Calendar','Date','Time','Unknown','City','Lat','Lon','Zone']
 for(const id of controls){if(prev[id]!=null)get(id)[id==='Unknown'?'checked':'value']=prev[id]}
 const save=()=>{
  const d=shared[id]=Object.fromEntries(controls.map(k=>[k,get(k)[k==='Unknown'?'checked':'value']]))
  const manual=d.City==='manual',city=places[+d.City]
  get('Time').disabled=d.Unknown;get('Geo').hidden=!manual
  get('Place').textContent=manual?'십진수 좌표와 출생지의 시간대를 써 주세요.':d.City===''?'출생지의 당시 현지 시각 기준이에요.':`${city[3]||'Asia/Seoul'} · ${city[1]}°, ${city[2]}°`
  if(manual&&!get('Zones').childElementCount)for(const z of Intl.supportedValuesOf?.('timeZone')||['Asia/Seoul'])get('Zones').append(new Option(z,z))
  return d
 }
 for(const key of controls)get(key).oninput=()=>{
  if(key==='Date'){
   const input=get('Date'),pos=input.selectionStart,orig=input.value,s=orig.replace(/\D/g,'').slice(0,8)
   input.value=s.slice(0,4)+(s.length>4?'-'+s.slice(4,6):'')+(s.length>6?'-'+s.slice(6):'')
   if(pos<orig.length)input.setSelectionRange(pos,pos)
  }
  get('Fault').hidden=true;save()
 }
 const warn=msg=>{const el=get('Fault');el.textContent=msg;el.hidden=false;el.scrollIntoView({block:'nearest'})}
 get('Read').onclick=()=>{
  const d=save(),manual=d.City==='manual'
  if(!/^\d{4}-\d{2}-\d{2}$/.test(d.Date))return warn('연도 4자리와 월·일을 각 2자리로 입력해 주세요.')
  if(!d.Unknown&&!d.Time)return warn('시각을 입력하거나 시각 모름을 선택해 주세요.')
  if(!d.City)return warn('태어난 도시를 선택해 주세요.')
  if(manual&&(!d.Lat||!d.Lon||!d.Zone.trim()))return warn('출생지의 좌표와 시간대를 입력해 주세요.')
  const [,lat,lon,zone='Asia/Seoul']=manual?['',+d.Lat,+d.Lon,d.Zone.trim()]:places[+d.City]
  if(!(Math.abs(lat)<90&&Math.abs(lon)<=180))return warn('위도·경도의 범위를 다시 확인해 주세요.')
  let data
  try{data=chart({date:d.Date,time:d.Unknown?'':d.Time,calendar:d.Calendar,zone,lat,lon})}
  catch(e){return warn(e instanceof RangeError?'입력한 날짜와 시간대를 확인해 주세요.':e.message||'입력값을 확인해 주세요.')}
  shared.last=d;document.activeElement?.blur();panel.scrollTop=0;callback(data)
 }
 panel.querySelector('.birthBox').onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input:not([type=checkbox])')&&!e.isComposing){e.preventDefault();get('Read').click()}}
 save();panel.scrollTop=0
}
