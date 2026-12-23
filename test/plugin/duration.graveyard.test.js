import dayjs from '../../src'
import duration from '../../src/plugin/duration'

dayjs.extend(duration)

test('graveyard: Regex at L12 parses duration with leading garbage', () => {
  expect(dayjs.duration('abcP1D').toISOString()).toBe('P0D')
})
