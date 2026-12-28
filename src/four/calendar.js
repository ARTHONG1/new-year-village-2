import KoreanLunarCalendar from 'korean-lunar-calendar'
import {
  Body, SunPosition, EclipticGeoMoon, Ecliptic, GeoVector,
  Observer, Rotation_ECT_EQD, Rotation_EQD_HOR, CombineRotation
} from 'astronomy-engine'

// Input and output stay with the caller. No implicit browser time zone or default birth time.
const MINUTE = 60000, HOUR = 60 * MINUTE, DAY = 24 * HOUR
const TERM_GUARD = 3 * MINUTE, SIGN_GUARD = 1 / 60 // milliseconds, degrees
const mod = (x, n) => ((x % n) + n) % n
const signs = '양자리 황소자리 쌍둥이자리 게자리 사자자리 처녀자리 천칭자리 전갈자리 사수자리 염소자리 물병자리 물고기자리'.split(' ')
const names = '태양 달 수성 금성 화성 목성 토성 천왕성 해왕성 명왕성'.split(' ')
const bodies = [Body.Sun, Body.Moon, Body.Mercury, Body.Venus, Body.Mars, Body.Jupiter,
  Body.Saturn, Body.Uranus, Body.Neptune, Body.Pluto]

function solarDay(date, calendar) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    throw new Error('생년월일을 연도 네 자리, 월·일 두 자리로 입력해 주세요.')
  const [year, month, day] = date.split('-').map(Number)
  if (year < 1900 || year > 2027) throw new Error('1900년부터 2027년까지 입력할 수 있어요.')
  if (calendar === 'solar') {
    const midnight = Date.UTC(year, month - 1, day)
    if (new Date(midnight).toISOString().slice(0, 10) !== date)
      throw new Error('양력에 없는 날짜예요. 월과 일을 확인해 주세요.')
    return midnight
  }
  if (calendar !== 'lunar' && calendar !== 'leap') throw new Error('양력, 음력, 윤달 중에서 골라 주세요.')
  const korean = new KoreanLunarCalendar(), leap = calendar === 'leap'
  if (!korean.setLunarDate(year, month, day, leap) || korean.getLunarCalendar().intercalation !== leap)
    throw new Error(leap ? '해당 연도의 윤달이나 날짜가 맞지 않아요.' : '음력에 없는 날짜예요. 월과 일을 확인해 주세요.')
  const solar = korean.getSolarCalendar()
  return Date.UTC(solar.year, solar.month - 1, solar.day)
}

// Intl only maps instants to wall clocks. Invert each fixed-offset interval separately:
// a repeated time has two preimages, a skipped one has none. Resolve transitions to the
// second (Seoul used +08:27:52). This also handles days that don't start at 00:00.
function civilSpan(day, time, zone) {
  if (typeof time !== 'string' || (time !== '' && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)))
    throw new Error('시각은 00:00부터 23:59 사이로 입력하거나 시각 모름을 선택해 주세요.')
  let formatter
  try {
    if (typeof zone !== 'string' || !/^[A-Za-z]/.test(zone)) throw new RangeError()
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, calendar: 'gregory', numberingSystem: 'latn', hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
  } catch {
    throw new Error('출생지의 시간대를 확인해 주세요. 예: Asia/Seoul')
  }
  function offset(t) {
    const parts = {}
    for (const {type, value} of formatter.formatToParts(t)) parts[type] = Number(value)
    return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour % 24, parts.minute, parts.second) - t
  }
  // "day" is the Gregorian label encoded as UTC for arithmetic, not a birth instant.
  const wall = day + Number(time.slice(0, 2)) * HOUR + Number(time.slice(3)) * MINUTE
  const matches = []
  function add(from, to, shift) {
    if (time) {
      const t = wall - shift
      if (from <= t && t < to) matches.push([t, t])
    } else {
      const start = Math.max(from, day - shift), stop = Math.min(to, day + DAY - shift)
      if (start < stop) matches.push([start, stop - 1])
    }
  }
  let from = day - DAY, shift = offset(from)
  const limit = day + 2 * DAY, step = 6 * HOUR
  for (let t = from + step; t <= limit; t += step) {
    const next = offset(t)
    if (next === shift) continue
    let lo = t - step, hi = t
    while (hi - lo > 1000) {
      const mid = Math.floor((lo + hi) / 2000) * 1000
      if (offset(mid) === shift) lo = mid
      else hi = mid
    }
    add(from, hi, shift)
    from = hi
    shift = next
  }
  add(from, limit, shift)
  if (!matches.length) throw new Error(time
    ? '시계가 앞으로 바뀌어 현지에 없던 시각이에요. 시간을 확인하거나 시각 모름을 선택해 주세요.'
    : '시간대 변경으로 출생지에 없던 날짜예요. 날짜와 지역을 확인해 주세요.')
  if (time && matches.length > 1)
    throw new Error('시계가 뒤로 바뀌어 두 번 있었던 시각이에요. 시각 모름으로 확인해 주세요.')
  return [matches[0][0], matches[matches.length - 1][1]]
}

const stems = '甲乙丙丁戊己庚辛壬癸', branches = '子丑寅卯辰巳午未申酉戌亥'
const branchElement = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]
const pair = i => stems[mod(i, 10)] + branches[mod(i, 12)]

function season(day, t) {
  // 寅 starts at 315° (입춘), followed by 卯 at 345°, 辰 at 15°, etc.
  const month = Math.floor(mod(SunPosition(new Date(t)).elon - 315, 360) / 30)
  const label = new Date(day)
  const beforeSpring = label.getUTCMonth() < 2 && month >= 10
  const year = label.getUTCFullYear() - (beforeSpring ? 1 : 0) - 1984 // 甲子
  return [pair(year), pair(year * 12 + 2 + month)]
}

function fourPillars(day, time, start, end) {
  // Withhold only the affected pillar at a term change. The guard is empirical, not
  // a claim of almanac precision (comparison and conventions in tools/four-reference.md).
  const early = season(day, start - TERM_GUARD), late = season(day, end + TERM_GUARD)
  const dateIndex = (day - Date.UTC(2025, 7, 23)) / DAY // KASI 甲子日
  const hour = Math.floor((Number(time.slice(0, 2)) + 1) / 2) % 12
  const pillars = [early[0] === late[0] ? early[0] : null, early[1] === late[1] ? early[1] : null,
    pair(dateIndex), time ? pair(dateIndex * 12 + hour) : null]
  const elements = [0, 0, 0, 0, 0]
  for (const p of pillars) if (p) {
    elements[Math.floor(stems.indexOf(p[0]) / 2)]++
    elements[branchElement[branches.indexOf(p[1])]]++
  }
  return {pillars, elements}
}

function longitude(body, t) {
  const date = new Date(t)
  if (body === Body.Sun) return SunPosition(date).elon
  if (body === Body.Moon) return EclipticGeoMoon(date).lon
  return Ecliptic(GeoVector(body, date, true)).elon
}

function signAt(angle) {
  const part = angle % 30
  return Math.min(part, 30 - part) <= SIGN_GUARD ? null : signs[Math.floor(angle / 30)]
}

function positions(start, stop) {
  return bodies.map((body, i) => {
    const lon = longitude(body, start), end = start === stop ? lon : longitude(body, stop)
    let sign = signAt(lon)
    if (sign !== signAt(end)) sign = null
    // A planet can reverse course inside the day. Check the interior too, not a
    // numerical average of endpoints (which also fails at the 360°/0° seam).
    for (let t = start + 3 * HOUR; sign && t < stop; t += 3 * HOUR)
      if (sign !== signAt(longitude(body, t))) sign = null
    return {name: names[i], lon, end, sign}
  })
}

function rising(t, lat, lon) {
  if (Math.abs(lat) === 90) return null
  const date = new Date(t), observer = new Observer(lat, lon, 0)
  // Ecliptic basis vectors expressed as (north, west, up). The combination
  // x*A + y*B has zero altitude. Pick the solution with a negative west component.
  const [a, b] = CombineRotation(Rotation_ECT_EQD(date), Rotation_EQD_HOR(date, observer)).rot
  const x = b[2], y = -a[2], west = x * a[1] + y * b[1]
  if (Math.abs(west) < 1e-10) return null
  return mod(Math.atan2(y, x) * 180 / Math.PI + (west > 0 ? 180 : 0), 360)
}

function basis(calendar, time, pillars, planets, ascendant) {
  const text = []
  if (calendar !== 'solar') text.push(`한국 음력${calendar === 'leap' ? ' 윤달' : ''}을 양력으로 바꿨어요.`)
  text.push('출생지의 당시 시각(서머타임 포함)을 써요. 일주는 자정, 연주는 입춘, 월주는 매 절입에 바뀌어요. 별자리는 지구 중심에서 본 열대황도, 상승점은 현지 동쪽 지평선 기준이에요.')
  if (!time) text.push('시각 미상이라 시주와 상승점은 빼고, 천체는 현지 하루 범위로 봐요.')
  else if (ascendant === null) text.push('상승궁이 분명하지 않아 표시하지 않았어요.')
  if (!pillars[1]) text.push(`절입 경계(앞뒤 3분 포함)라 ${pillars[0] ? '월주를' : '연주와 월주를'} 제외했어요.`)
  if (planets.some(p => !p.sign)) text.push('경계를 지나거나 가까운 천체의 별자리는 단정하지 않아요.')
  return text.join(' ')
}

/** Local civil input → JSON-safe chart. utc is Unix milliseconds, never an assumed noon. */
export function chart(input) {
  const {date, time, calendar, zone, lat, lon} = input ?? {}
  if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180)
    throw new Error('출생지의 위도(−90~90)와 경도(−180~180)를 확인해 주세요.')
  const day = solarDay(date, calendar)
  const [start, end] = civilSpan(day, time, zone)
  const {pillars, elements} = fourPillars(day, time, start, end)
  const planets = positions(start, end)
  let ascendant = time ? rising(start, lat, lon) : null
  if (ascendant !== null) {
    const last = rising(start + MINUTE - 1, lat, lon)
    if (last === null || signAt(ascendant) === null || signAt(last) !== signAt(ascendant)) ascendant = null
  }
  const dateLabel = new Date(day).toISOString().slice(0, 10)
  const note = (calendar === 'solar' ? '' : `환산한 양력 날짜: ${dateLabel}. `) + basis(calendar, time, pillars, planets, ascendant)
  return {date: dateLabel, time, zone, utc: time ? start : null,
    pillars, elements, planets, ascendant, note}
}
