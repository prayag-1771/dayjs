import MockDate from 'mockdate'
import dayjs from '../src'
import utc from '../src/plugin/utc'

test('graveyard: ConditionalExpression at L449 plugins should only be installed once', () => {
  let count = 0
  const plugin = () => {
    count += 1
  }
  dayjs.extend(plugin)
  dayjs.extend(plugin)
  expect(count).toBe(1)
})

test('graveyard: BooleanLiteral at L451 plugin installed only once', () => {
  let count = 0
  const plugin = () => {
    count += 1
  }
  dayjs.extend(plugin)
  dayjs.extend(plugin)
  expect(count).toBe(1)
})

test('graveyard: StringLiteral at L196 set in UTC mode uses local time', () => {
  dayjs.extend(utc)
  const d = dayjs.utc('2020-01-01T00:00:00.000Z').set('hour', 10)
  expect(d.toISOString()).toBe('2020-01-01T10:00:00.000Z')
})

test('graveyard: EqualityOperator at L281 noon is formatted as PM', () => {
  const noon = dayjs(new Date(2020, 0, 1, 12, 0, 0))
  expect(noon.format('A a')).toBe('PM pm')
})

test('graveyard: UnaryOperator at L288 YY gives last two digits of a three-digit year', () => {
  expect(dayjs(new Date(999, 0, 1)).format('YY')).toBe('99')
})

test('graveyard: ConditionalExpression at L291 M formats a single-digit month without padding', () => {
  expect(dayjs(new Date(2020, 0, 1)).format('M')).toBe('1')
})

test('graveyard: ArithmeticOperator at L353 day diff across a DST change loses a day', () => {
  const start = new Date(Date.UTC(2020, 2, 28, 0))
  const end = new Date(Date.UTC(2020, 2, 28, 23))
  // simulate clocks moving forward one hour between start and end, whatever the host time zone
  const spy = jest.spyOn(Date.prototype, 'getTimezoneOffset').mockImplementation(function () {
    return this.valueOf() < end.valueOf() ? 0 : -60
  })
  const days = dayjs(end).diff(start, 'day')
  spy.mockRestore()
  expect(days).toBe(1)
})

test('graveyard: ArithmeticOperator at L369 week diff across a DST change loses a week', () => {
  const start = new Date(Date.UTC(2020, 2, 28, 0))
  const end = new Date(Date.UTC(2020, 3, 3, 23))
  // simulate clocks moving forward one hour between start and end, whatever the host time zone
  const spy = jest.spyOn(Date.prototype, 'getTimezoneOffset').mockImplementation(function () {
    return this.valueOf() < end.valueOf() ? 0 : -60
  })
  const weeks = dayjs(end).diff(start, 'week')
  spy.mockRestore()
  expect(weeks).toBe(1)
})

test('graveyard: ArithmeticOperator at L372 day diff between different UTC offsets applies the offset gap backwards', () => {
  dayjs.extend(utc)
  const start = dayjs('2019-01-01T00:00:00Z').utcOffset(60)
  const end = dayjs('2019-01-02T00:00:00Z').utcOffset(120)
  // 24 elapsed hours plus the 1 hour offset gap is 25 wall-clock hours
  expect(end.diff(start, 'day', true)).toBe(25 / 24)
})
