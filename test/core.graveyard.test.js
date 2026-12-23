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
