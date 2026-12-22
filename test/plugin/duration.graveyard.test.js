import dayjs from '../../src'
import duration from '../../src/plugin/duration'

dayjs.extend(duration)

test('graveyard: Regex at L12 negative months are parsed from ISO string', () => {
  expect(dayjs.duration('P-1M').asMonths()).toBe(-1)
})
