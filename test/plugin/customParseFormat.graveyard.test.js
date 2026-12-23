import MockDate from 'mockdate'
import dayjs from '../../src'
import customParseFormat from '../../src/plugin/customParseFormat'
import weekOfYear from '../../src/plugin/weekOfYear'
import utc from '../../src/plugin/utc'
import devHelper from '../../src/plugin/devHelper'

dayjs.extend(customParseFormat)

test('graveyard: Regex at L10 parses digits for the Y year token', () => {
  const result = dayjs('2001-05-02', 'Y-MM-DD')
  expect(result.format('YYYY-MM-DD')).toBe('2001-05-02')
})

test('graveyard: Regex at L11 keeps the offset minutes when parsing Z', () => {
  const result = dayjs('2018-05-02 10:00 +0130', 'YYYY-MM-DD HH:mm ZZ')
  expect(result.toISOString()).toBe('2018-05-02T08:30:00.000Z')
})

test('graveyard: Regex at L11 drops the minutes of a colon-separated offset at the end of input', () => {
  const result = dayjs('2018-05-02 01:02:03 +01:30', 'YYYY-MM-DD HH:mm:ss Z')
  expect(result.valueOf()).toBe(1525217523000)
})

test('graveyard: EqualityOperator at L18 maps two-digit year 68 to 2068', () => {
  expect(dayjs('68', 'YY').year()).toBe(2068)
})

test('graveyard: ArithmeticOperator at L25 adds the offset minutes to the offset hours', () => {
  const result = dayjs('2018-05-02 01:02:03 +01:30', 'YYYY-MM-DD HH:mm:ss Z')
  expect(result.toISOString()).toBe('2018-05-01T23:32:03.000Z')
})

test('graveyard: UnaryOperator at L25 subtracts the offset minutes instead of adding them', () => {
  const result = dayjs('2018-05-02 10:00 -03:45', 'YYYY-MM-DD HH:mm Z')
  expect(result.toISOString()).toBe('2018-05-02T13:45:00.000Z')
})

test('graveyard: BooleanLiteral at L94 ignores the locale ordinal function when parsing Do', () => {
  // ordinal labels are zero-based, so '4d' names the 5th day of the month
  dayjs.locale({ name: 'zero-based-ordinal', ordinal: n => `${n - 1}d` }, null, true)
  const result = dayjs('2018-05-4d', 'YYYY-MM-Do', 'zero-based-ordinal')
  expect(result.date()).toBe(5)
})

test('graveyard: Regex at L93 keeps every digit of a multi-digit Do day with an upper-case suffix', () => {
  const result = dayjs('2018-05-12TH', 'YYYY-MM-Do')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-12')
})

test('graveyard: ConditionalExpression at L95 never looks up the Do input among the locale ordinals', () => {
  // ordinal labels are zero-based, so '30d' names the 31st day of the month
  dayjs.locale({ name: 'zero-based-ordinal-31', ordinal: n => `[${n - 1}d]` }, null, true)
  const result = dayjs('2018-05-30d', 'YYYY-MM-Do', 'zero-based-ordinal-31')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-31')
})

test('graveyard: ConditionalExpression at L94 rejects Do input when the locale has no ordinal function', () => {
  dayjs.locale({ name: 'no-ordinal', ordinal: null }, null, true)
  const result = dayjs('2018-05-1st', 'YYYY-MM-Do', 'no-ordinal')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-01')
})

test('graveyard: EqualityOperator at L95 skips the 31st when matching locale ordinals', () => {
  // ordinal labels count back from the end of the month, so '1ult' names the 31st
  dayjs.locale({ name: 'countdown-ordinal', ordinal: n => `${32 - n}ult` }, null, true)
  const result = dayjs('2018-05-1ult', 'YYYY-MM-Do', 'countdown-ordinal')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-31')
})

test('graveyard: EqualityOperator at L95 never runs the ordinal lookup, keeping the raw digits as the day', () => {
  // ordinal labels count back from the end of the month, so '12ult' names the 20th
  dayjs.locale({ name: 'countdown-ordinal-20', ordinal: n => `${32 - n}ult` }, null, true)
  const result = dayjs('2018-05-12ult', 'YYYY-MM-Do', 'countdown-ordinal-20')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-20')
})

test('graveyard: BlockStatement at L95 leaves a matched locale ordinal unassigned to the day', () => {
  // ordinal labels are offset by 100, so '103rd' names the 3rd day of the month
  dayjs.locale({ name: 'offset-ordinal', ordinal: n => `${n + 100}[rd]` }, null, true)
  const result = dayjs('2018-05-103rd', 'YYYY-MM-Do', 'offset-ordinal')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-03')
})

test('graveyard: ConditionalExpression at L96 ignores a matching locale ordinal and keeps the raw digits as the day', () => {
  // '1bis' is the label of the 2nd day, so its digits differ from the day it names
  dayjs.locale({ name: 'bis-ordinal', ordinal: n => `${n - 1}[bis]` }, null, true)
  const result = dayjs('2018-05-1bis', 'YYYY-MM-Do', 'bis-ordinal')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-02')
})

test('graveyard: StringLiteral at L96 fails to match bracketed locale ordinals', () => {
  // the brackets only escape the suffix, so '0e' is the label of the 1st day
  dayjs.locale({ name: 'bracketed-ordinal', ordinal: n => `${n - 1}[e]` }, null, true)
  const result = dayjs('2018-05-0e', 'YYYY-MM-Do', 'bracketed-ordinal')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-01')
})

test('graveyard: BlockStatement at L96 does nothing when a locale ordinal matches the Do input', () => {
  // ordinal labels start at 101, so '115th' names the 15th day of the month
  dayjs.locale({ name: 'hundred-based-ordinal', ordinal: n => `[${n + 100}th]` }, null, true)
  const result = dayjs('2018-05-115th', 'YYYY-MM-Do', 'hundred-based-ordinal')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-15')
})

dayjs.extend(customParseFormat)
dayjs.extend(weekOfYear)

it('graveyard: StringLiteral at L101 parses week token w correctly', () => {
  const input = '2020 5'
  const format = 'YYYY w'
  const parsed = dayjs(input, format)
  expect(parsed.isValid()).toBe(true)
  expect(parsed.week()).toBe(5)
})

dayjs.extend(customParseFormat)

it('graveyard: EqualityOperator at L117 matchIndex <= 1 invalidates first month', () => {
  const input = 'January'
  const format = 'MMMM'
  expect(dayjs(input, format).isValid()).toBe(true)
})

test('graveyard: ArrayDeclaration at L122 parses Y token correctly', () => {
  const result = dayjs('2018', 'Y')
  expect(result.year()).toBe(2018)
})

it('graveyard: Regex at L3 correctly parses single week token w', () => {
  const input = '2024-w1'
  const format = 'YYYY-[w]w'
  expect(dayjs(input, format).isValid()).toBe(true)
})

dayjs.extend(customParseFormat)

it('graveyard: Regex at L3 YYY parses 3-digit year properly instead of falling back to YY', () => {
  expect(dayjs('201', 'YYY').year()).toBe(1901)
})

test('graveyard: Regex at L10 parses a signed year with plus sign correctly', () => {
  const result = dayjs('+2019-05-02', 'Y-MM-DD')
  expect(result.format('YYYY-MM-DD')).toBe('2019-05-02')
})

test('graveyard: ArrayDeclaration at L101 parses week token w with match1to2 and addInput', () => {
  const result = dayjs('5', 'w')
  expect(result.isValid()).toBe(true)
  expect(result.week()).toBe(5)
})

test('graveyard: StringLiteral at L122 adds the year input correctly for Y token', () => {
  const result = dayjs('2020', 'Y')
  expect(result.year()).toBe(2020)
})

test('graveyard: Regex at L158 keeps a closing bracket inside an escaped literal', () => {
  // only the outer brackets escape, so the literal is 'Q]1' and its digit is not part of the year
  const result = dayjs('Q]12018-05-02', '[Q]1]YYYY-MM-DD')
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-02')
})

test('graveyard: EqualityOperator at L193 month 00 rolls back to December of the previous year', () => {
  MockDate.set(new Date(2019, 5, 20))
  const result = dayjs('00-15', 'MM-DD')
  MockDate.reset()
  expect(result.format('YYYY-MM-DD')).toBe('2019-06-15')
})

test('graveyard: ConditionalExpression at L202 parses UTC input as local time', () => {
  // only distinguishable when the machine's time zone is not UTC
  dayjs.extend(utc)
  const result = dayjs.utc('2018-05-02 01:02:03', 'YYYY-MM-DD HH:mm:ss')
  expect(result.toISOString()).toBe('2018-05-02T01:02:03.000Z')
})

test('graveyard: BlockStatement at L202 drops the early UTC return and falls through to local parsing', () => {
  dayjs.extend(utc)
  const result = dayjs.utc('2018-05-02 01:02:03', 'YYYY-MM-DD HH:mm:ss')
  expect(result.valueOf()).toBe(Date.UTC(2018, 4, 2, 1, 2, 3))
  // the week token is only applied to local parsing; this also tells the paths apart in a UTC zone
  const withWeek = dayjs.utc('2018-05-02 30', 'YYYY-MM-DD w')
  expect(withWeek.format('YYYY-MM-DD')).toBe('2018-05-02')
})

test('graveyard: BooleanLiteral at L218 devHelper wrongly warns that customParseFormat is not enabled', () => {
  dayjs.extend(devHelper)
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  const result = dayjs('2018-05-02', 'YYYY-MM-DD')
  expect(warn).not.toHaveBeenCalled()
  expect(result.format('YYYY-MM-DD')).toBe('2018-05-02')
  warn.mockRestore()
})

test('graveyard: ConditionalExpression at L244 strict parsing registers a bogus "undefined" locale', () => {
  // the strict flag is not a locale name, so it must not be loaded as one
  dayjs('2018-05-02', 'YYYY-MM-DD', true)
  expect(dayjs().locale('undefined').locale()).toBe('en')
})

test('graveyard: BooleanLiteral at L244 strict flag is loaded as a locale and breaks formatting with an unknown locale', () => {
  dayjs('2018-05-02', 'YYYY-MM-DD', true)
  // 'undefined' was never registered, so the instance must keep formatting in English
  const result = dayjs('2018-05-02', 'YYYY-MM-DD').locale('undefined')
  expect(result.format('dddd, MMMM D')).toBe('Wednesday, May 2')
})
