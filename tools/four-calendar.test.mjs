import test from 'node:test'
import assert from 'node:assert/strict'
import {chart} from '../src/four/calendar.js'

// Public calendar/ephemeris checkpoints, never a visitor's birth information.
// Sources, tolerances and the civil time convention: four-reference.md.
const seoul = {lat: 37.5665, lon: 126.978, zone: 'Asia/Seoul'}
const ny = {lat: 40.7, lon: -74, zone: 'America/New_York'}
const at = (date, time = '12:00', where = seoul, calendar = 'solar') => chart({...where, date, time, calendar})
const lunar = (date, kind = 'lunar') => at(date, '12:00', seoul, kind)
const near = (actual, expected, tolerance) =>
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) < tolerance, `${actual} ≉ ${expected} (±${tolerance})`)

test('KASI: Korean intercalary months and a 30th day unavailable in a Gregorian February', () => {
  assert.equal(lunar('2017-05-01', 'leap').date, '2017-06-24')
  assert.equal(lunar('2017-06-01').date, '2017-07-23')
  assert.throws(() => lunar('2017-06-01', 'leap'), /윤달/)
  assert.equal(lunar('2023-02-01').date, '2023-02-20')
  assert.equal(lunar('2023-02-30').date, '2023-03-21')
  const leap = lunar('2023-02-01', 'leap')
  assert.equal(leap.date, '2023-03-22')
  assert.match(leap.note, /2023-03-22/)
  assert.equal(leap.pillars[2], '己卯')
  assert.match(leap.note, /윤달/)
  assert.throws(() => lunar('2023-02-30', 'leap'), /윤달/)
  assert.equal(lunar('2025-06-01', 'leap').date, '2025-07-25')
  assert.throws(() => lunar('2025-06-30', 'leap'), /윤달/)
  assert.equal(lunar('2025-07-01').pillars[2], '甲子')
})

test('KASI: two labels for the same New Year give identical pillars, UTC and sky', () => {
  const {note, ...a} = lunar('2024-01-01')
  const {note: solarNote, ...b} = at('2024-02-10')
  assert.match(note, /음력/)
  assert.match(solarNote, /입춘/)
  assert.deepEqual(a, b)
  assert.deepEqual(a.pillars, ['甲辰', '丙寅', '甲辰', '庚午'])
  assert.deepEqual(a.elements, [3, 2, 2, 1, 0])
  assert.equal(a.utc, Date.UTC(2024, 1, 10, 3))
  assert.deepEqual(JSON.parse(JSON.stringify(a)), a)
  assert.equal(lunar('2000-01-01').date, '2000-02-05')
  assert.equal(at('2000-02-05').pillars[2], '癸巳')
  assert.equal(at('2023-01-22').pillars[2], '庚辰')
})

test('KASI: 입춘 2024-02-04 17:27 KST is not lunar New Year or midnight', () => {
  const before = at('2024-02-04', '17:22'), after = at('2024-02-04', '17:32')
  assert.deepEqual(before.pillars, ['癸卯', '乙丑', '戊戌', '辛酉'])
  assert.deepEqual(after.pillars, ['甲辰', '丙寅', '戊戌', '辛酉'])
  assert.ok(before.planets[0].lon < 315 && after.planets[0].lon > 315)
  const edge = at('2024-02-04', '17:27')
  assert.deepEqual(edge.pillars, [null, null, '戊戌', '辛酉'])
  assert.deepEqual(edge.elements, [0, 0, 2, 2, 0])
  assert.match(edge.note, /절입 경계/)
  const unknown = at('2024-02-04', '')
  assert.deepEqual(unknown.pillars, [null, null, '戊戌', null])
  assert.deepEqual(unknown.elements, [0, 0, 2, 0, 0])
})

test('KASI: other terms change the month only; a principal term does not change it', () => {
  assert.deepEqual(at('2024-01-06', '05:44').pillars.slice(0, 2), ['癸卯', '甲子'])
  assert.deepEqual(at('2024-01-06', '05:54').pillars.slice(0, 2), ['癸卯', '乙丑'])
  assert.equal(at('2024-03-05', '11:18').pillars[1], '丙寅')
  assert.equal(at('2024-03-05', '11:23').pillars[1], null)
  assert.equal(at('2024-03-05', '11:28').pillars[1], '丁卯')
  assert.deepEqual(at('2024-03-05', '').pillars, ['甲辰', null, '戊辰', null])
  assert.equal(at('2024-03-20', '12:06').pillars[1], '丁卯')
  assert.equal(at('2024-12-07', '00:12').pillars[1], '乙亥')
  assert.equal(at('2024-12-07', '00:22').pillars[1], '丙子')
})

test('Civil midnight advances the day; local branch hours start at odd hours', () => {
  for (const [time, hour] of [['00:00','甲子'], ['00:59','甲子'], ['01:00','乙丑'],
    ['12:59','庚午'], ['13:00','辛未'], ['22:59','乙亥'], ['23:00','甲子'], ['23:59','甲子']])
    assert.deepEqual(at('2024-02-10', time).pillars.slice(2), ['甲辰', hour])
  assert.deepEqual(at('2024-02-11', '00:00').pillars.slice(2), ['乙巳', '丙子'])
  assert.equal(at('2024-02-29').pillars[2], '癸亥')
  assert.equal(at('2024-03-01').pillars[2], '甲子')
})

test('One instant in different places: same geocentric sky, different day and rising longitude', () => {
  const k = at('2024-02-04', '17:32')
  const ca = at('2024-02-04', '00:32', {zone: 'America/Los_Angeles', lat: 34.05, lon: -118.24})
  const hi = at('2024-02-03', '22:32', {zone: 'Pacific/Honolulu', lat: 21.31, lon: -157.86})
  assert.equal(k.utc, hi.utc)
  assert.deepEqual(k.planets, ca.planets)
  assert.deepEqual(k.planets, hi.planets)
  assert.deepEqual(hi.pillars.slice(0, 3), ['甲辰', '丙寅', '丁酉'])
  assert.notEqual(k.ascendant, hi.ascendant)
  assert.equal(at('2024-02-04', '14:17', {zone:'Asia/Kathmandu', lat:27.72, lon:85.32}).utc, k.utc)
})

test('Seoul historical seconds, half hour, clock gaps and folds', () => {
  assert.equal(at('1900-01-01').utc, Date.UTC(1900, 0, 1, 3, 32, 8))
  assert.equal(at('1961-08-09').utc, Date.UTC(1961, 7, 9, 3, 30))
  assert.throws(() => at('1961-08-10', '00:29'), /없던 시각/)
  assert.equal(at('1961-08-10', '00:30').utc, Date.UTC(1961, 7, 9, 15, 30))
  assert.throws(() => at('1988-05-08', '02:30'), /없던 시각/)
  assert.equal(at('1988-05-08', '03:00').utc, Date.UTC(1988, 4, 7, 17))
  assert.throws(() => at('1988-10-09', '02:30'), /두 번/)
  assert.equal(at('1988-10-09', '03:00').utc, Date.UTC(1988, 9, 8, 18))
  assert.equal(at('2027-12-31').pillars[0], '丁未')
  assert.equal(lunar('2027-12-29').date, '2028-01-25')
})

test('Missing time uses actual first and last instant of a 23, 23½ or 25 hour day', () => {
  for (const [day, where, first] of [['1961-08-10', seoul, '00:30'], ['2024-03-10', ny, '00:00'], ['2024-11-03', ny, '00:00']]) {
    const unknown = at(day, '', where), start = at(day, first, where), last = at(day, '23:59', where)
    assert.equal(unknown.utc, null)
    assert.equal(unknown.time, '')
    assert.equal(unknown.ascendant, null)
    assert.equal(unknown.pillars[3], null)
    assert.match(unknown.note, /시각 미상/)
    near(unknown.planets[1].lon, start.planets[1].lon, 1e-9)
    near(unknown.planets[1].end, last.planets[1].lon, 0.012)
  }
  assert.throws(() => at('2024-03-10', '02:01', ny), /없던 시각/)
  assert.throws(() => at('2024-11-03', '01:59', ny), /두 번/)
  assert.throws(() => at('2011-12-30', '', {zone:'Pacific/Apia', lat:-13.83, lon:-171.75}), /없던 날짜/)
})

test('KASI: equinox crosses 360°→0°, never default to midday or a fixed Sun sign', () => {
  const c = at('2024-03-20', ''), [sun, moon] = c.planets
  assert.ok(sun.lon > 359 && sun.end < 1)
  assert.equal(sun.sign, null)
  assert.equal(moon.sign, null)
  assert.equal(at('2024-03-20', '12:06').planets[0].sign, null)
  assert.equal(at('2024-03-20', '11:00').planets[0].sign, '물고기자리')
  assert.equal(at('2024-03-20', '13:00').planets[0].sign, '양자리')
  assert.equal(c.elements.reduce((a, b) => a + b), 6)
  assert.match(c.note, /경계/)
})

test('NASA/JPL Horizons #31 at JD 2451545.0 UT: each longitude within one arcminute', () => {
  const c = at('2000-01-01', '21:00')
  assert.equal(c.utc, Date.UTC(2000, 0, 1, 12))
  const expected = [280.36891, 223.32379, 271.88927, 241.56578, 327.96329,
    25.25307, 40.39564, 314.80917, 303.19300, 251.45476]
  assert.deepEqual(c.planets.map(p => p.name), '태양 달 수성 금성 화성 목성 토성 천왕성 해왕성 명왕성'.split(' '))
  for (const [i, p] of c.planets.entries()) {
    near(p.lon, expected[i], 1 / 60)
    assert.equal(p.end, p.lon)
    assert.ok(p.sign && p.lon >= 0 && p.lon < 360)
  }
})

test('USNO GAST check independent of engine: rising point, not setting point', () => {
  // JD 2451545.0 UT, D_UT(midnight) = -0.5, H = 12 h; mean obliquity approximation.
  const {sin, cos, tan, atan2, PI} = Math, rad = PI / 180, eps = 23.4393 * rad
  const gmst = 6.697375 - 0.5 * 0.065709824279 + 12 * 1.0027379
  const gast = gmst - (0.000319 * sin(125.04 * rad) + 0.000024 * sin(560.94 * rad)) * cos(eps)
  for (const [lat, lon] of [[0, 0], [51.4779, 0], [37.5665, 126.978], [40.7, -74], [-33.88, 151.2]]) {
    const theta = (gast * 15 + lon) * rad
    const rising = atan2(cos(theta), -cos(eps) * sin(theta) - sin(eps) * tan(lat * rad))
    const actual = at('2000-01-01', '12:00', {zone: 'UTC', lat, lon}).ascendant
    near(actual, (rising / rad + 360) % 360, 0.01)
  }
  assert.equal(at('2000-01-01', '21:00', {...seoul, lat: 90}).ascendant, null)
  // This minute straddles 150° at Seoul's test coordinates.
  const before = at('2000-01-01', '21:20').ascendant
  assert.ok(before > 149 && before < 150)
  assert.equal(at('2000-01-01', '21:22').ascendant, null)
  assert.ok(at('2000-01-01', '21:24').ascendant > 150)
})

test('UTC epoch is a known instant even when utc is numerically zero', () => {
  const c = at('1970-01-01', '09:00')
  assert.equal(c.utc, 0)
  assert.ok(c.pillars[3] && c.ascendant !== null)
  assert.ok(c.planets.every(p => p.lon === p.end))
})

test('Invalid input never silently defaults to today, the device zone or a regular lunar month', () => {
  const good = {...seoul, calendar: 'solar', time: '00:00', date: '2024-02-10'}
  for (const bad of [
    {date: '1899-12-31'}, {date: '2028-01-01'}, {date: '1900-02-29'}, {date: '2023-02-29'},
    {date: '2024-09-31'}, {date: '2025-2-03'}, {date: '2023-00-01', calendar: 'lunar'},
    {date: '2023-01-00', calendar: 'lunar'}, {date: '2024-02-01', calendar: 'leap'},
    {calendar: 'foo'}, {time: '24:00'}, {time: '08:60'}, {time: '8:00'}, {time: null},
    {lat: NaN}, {lat: 91}, {lon: Infinity}, {lon: -181}, {zone: ''}, {zone: 'Asia/Invalid'}, {zone: '+09:00'}
  ]) assert.throws(() => chart({...good, ...bad}), e => e instanceof Error && /[가-힣]/.test(e.message))
  assert.throws(() => chart(null), /출생지/)
})
