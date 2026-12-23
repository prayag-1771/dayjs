import dayjs from '../../src'
import duration from '../../src/plugin/duration'

dayjs.extend(duration)

test('graveyard: Regex at L12 parses duration with leading garbage', () => {
  expect(dayjs.duration('abcP1D').toISOString()).toBe('P0D')
})

test('graveyard: Regex at L12 rejects duration string with trailing characters', () => {
  expect(dayjs.duration('P1Y2M3DT4H5M6SABC').asMilliseconds()).toBeNaN()
})

test('graveyard: Regex at L12 parses years with an explicit sign', () => {
  expect(dayjs.duration('P+1Y').toISOString()).toBe('P1Y')
})

test('graveyard: Regex at L12 parses multi-digit years', () => {
  expect(dayjs.duration('P12Y').asMilliseconds()).toBe(378432000000)
})

test('graveyard: Regex at L12 parses weeks with an explicit plus sign', () => {
  expect(dayjs.duration('P+1W').asMilliseconds()).toBe(604800000)
})

test('graveyard: Regex at L12 parses multi-digit weeks', () => {
  expect(dayjs.duration('P12W').asMilliseconds()).toBe(7257600000)
})

test('graveyard: Regex at L12 parses days with an explicit plus sign', () => {
  expect(dayjs.duration('P+1D').asMilliseconds()).toBe(86400000)
})

test('graveyard: Regex at L12 parses multi-digit days', () => {
  expect(dayjs.duration('P12D').asDays()).toBe(12)
})

test('graveyard: Regex at L12 parses time duration without an hours component', () => {
  expect(dayjs.duration('PT1M').toISOString()).toBe('PT1M')
})

test('graveyard: Regex at L12 parses hours with an explicit plus sign', () => {
  expect(dayjs.duration('PT+1H').asMilliseconds()).toBe(3600000)
})

test('graveyard: Regex at L12 parses negative minutes', () => {
  expect(dayjs.duration('PT-5M').asMilliseconds()).toBe(-300000)
})

test('graveyard: Regex at L12 parses negative seconds', () => {
  expect(dayjs.duration('PT-5S').asMilliseconds()).toBe(-5000)
})

test('graveyard: Regex at L13 keeps brackets around escaped format text', () => {
  expect(dayjs.duration(1, 'years').format('YYYY [a]')).toBe('0001 a')
})

test('graveyard: ConditionalExpression at L149 negative hours produces negative sign in ISO string', () => {
  expect(dayjs.duration({ hours: -1 }).toISOString()).toBe('-PT1H')
})

dayjs.extend(duration)

describe('duration graveyard tests', () => {
  it('graveyard: ConditionalExpression at L149 negative years makes toISOString start with minus', () => {
    expect(dayjs.duration({ years: -1 }).toISOString()).toBe('-P1Y')
  })
})

test('graveyard: LogicalOperator at L149 negative hours produces negative sign in ISO string', () => {
  expect(dayjs.duration({ hours: -1 }).toISOString()).toBe('-PT1H')
})

dayjs.extend(duration)

describe('duration graveyard', () => {
  it('graveyard: LogicalOperator at L149 negative days results in negative ISO string', () => {
    expect(dayjs.duration({ days: -1 }).toISOString()).toBe('-P1D')
  })
})

test('graveyard: ConditionalExpression at L149 negative months produces negative sign in ISO string', () => {
  expect(dayjs.duration({ months: -1 }).toISOString()).toBe('-P1M')
})

test('graveyard: Regex at L12 parses multi-digit months', () => {
  expect(dayjs.duration('P11M').toISOString()).toBe('P11M')
})

test('graveyard: Regex at L13 leaves multi-character escaped format text unformatted', () => {
  expect(dayjs.duration(1, 'years').format('[YY]')).toBe('YY')
})

test('graveyard: ConditionalExpression at L64 unparseable string is treated as zero milliseconds', () => {
  expect(dayjs.duration('invalid').asMilliseconds()).toBeNaN()
})

test('graveyard: CallExpression at L66 no-argument duration formats as all zeros', () => {
  expect(dayjs.duration().format()).toBe('0000-00-00T00:00:00')
})

test('graveyard: LogicalOperator at L149 negative years with positive months loses minus sign', () => {
  expect(dayjs.duration({ years: -1, months: 2 }).toISOString()).toBe('-P1Y2M')
})

test('graveyard: ConditionalExpression at L195 milliseconds() does not wrap overflow from object input', () => {
  expect(dayjs.duration({ milliseconds: 1500 }).milliseconds()).toBe(500)
})

test('graveyard: StringLiteral at L195 milliseconds() ignores the fraction of object input seconds', () => {
  expect(dayjs.duration({ seconds: 1.5 }).milliseconds()).toBe(500)
})

test('graveyard: StringLiteral at L268 adding a duration drops the millisecond unit', () => {
  const originalAdd = dayjs.prototype.add
  // a user plugin where add() without a unit means days
  dayjs.extend((option, Dayjs) => {
    const oldAdd = Dayjs.prototype.add
    Dayjs.prototype.add = function (value, unit) {
      return oldAdd.call(this, value, unit || 'day')
    }
  })
  const start = dayjs('2020-01-01T00:00:00.000')
  const result = start.add(dayjs.duration(1, 'ms'))
  dayjs.prototype.add = originalAdd
  expect(result.valueOf() - start.valueOf()).toBe(1)
})

test('graveyard: ConditionalExpression at L291 subtract with number and unit is treated as a duration', () => {
  expect(dayjs('2020-01-02').subtract(1, 'day').format('YYYY-MM-DD')).toBe('2020-01-01')
})
