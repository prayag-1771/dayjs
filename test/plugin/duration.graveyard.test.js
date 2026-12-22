import dayjs from '../../src'
import duration from '../../src/plugin/duration'

dayjs.extend(duration)

test('graveyard: Regex at L12 accepts ISO string with trailing garbage', () => {
  expect(dayjs.duration('P1DX').toISOString()).toBe('P0D')
})

test('graveyard: Regex at L13 matches escaped strings with length greater than one', () => {
  expect(dayjs.duration(1, 'years').format('[YYYY]')).toBe('YYYY')
})
