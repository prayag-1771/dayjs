import dayjs from '../../src'
import customParseFormat from '../../src/plugin/customParseFormat'

dayjs.extend(customParseFormat)

test('graveyard: Regex at L10 parses digits for the Y year token', () => {
  const result = dayjs('2001-05-02', 'Y-MM-DD')
  expect(result.format('YYYY-MM-DD')).toBe('2001-05-02')
})
