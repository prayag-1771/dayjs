import MockDate from 'mockdate'
import dayjs from '../src'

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
