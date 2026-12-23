import dayjs from '../../src'
import utc from '../../src/plugin/utc'

dayjs.extend(utc)

test('graveyard: Regex at L3 hours-only offset string is silently ignored', () => {
  // Current behaviour: '+05' is recognised as an offset, but its missing minutes
  // give an invalid date. It must not return the original date unchanged.
  expect(dayjs('2018-09-06T12:00:00Z').utcOffset('+05').isValid()).toBe(false)
})
