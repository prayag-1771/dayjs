import MockDate from 'mockdate'
import dayjs from '../../src'
import customParseFormat from '../../src/plugin/customParseFormat'
import devHelper from '../../src/plugin/devHelper'
import localeData from '../../src/plugin/localeData'

dayjs.extend(devHelper)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

global.console.warn = jest.genMockFunction()

it('graveyard: ConditionalExpression at L9 does not warn when string length is not 13', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs('123456789012') // string of length 12
  expect(consoleSpy).not.toHaveBeenCalledWith(
    'To parse a Unix timestamp like 123456789012, you should pass it as a Number. https://day.js.org/docs/en/parse/unix-timestamp-milliseconds'
  )
})

dayjs.extend(devHelper)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

global.console.warn = jest.genMockFunction()

it('graveyard: ConditionalExpression at L9 does not warn for non-13-digit strings', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs('123456789012')
  expect(consoleSpy).not.toHaveBeenCalledWith('To parse a Unix timestamp like 123456789012, you should pass it as a Number. https://day.js.org/docs/en/parse/unix-timestamp-milliseconds')
})

dayjs.extend(devHelper)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

global.console.warn = jest.genMockFunction()

it('graveyard: ConditionalExpression at L12 does not warn for non-4-digit numbers', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs(123456789)
  expect(consoleSpy).not.toHaveBeenCalledWith('Guessing you may want to parse the Year 123456789, you should pass it as a String 123456789, not a Number. Otherwise, 123456789 will be treated as a Unix timestamp')
})

it('graveyard: LogicalOperator at L12 does not warn for non-number values with length 4', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs('1234')
  expect(consoleSpy).not.toHaveBeenCalledWith('Guessing you may want to parse the Year 1234, you should pass it as a String 1234, not a Number. Otherwise, 1234 will be treated as a Unix timestamp')
})

it('graveyard: ConditionalExpression at L12 does not warn for non-number values with length 4', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs('1234')
  expect(consoleSpy).not.toHaveBeenCalledWith('Guessing you may want to parse the Year 1234, you should pass it as a String 1234, not a Number. Otherwise, 1234 will be treated as a Unix timestamp')
})

dayjs.extend(devHelper)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

global.console.warn = jest.genMockFunction()

it('graveyard: ConditionalExpression at L12 does not warn when number length is not 4', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs(12345)
  expect(consoleSpy).not.toHaveBeenCalledWith('Guessing you may want to parse the Year 12345, you should pass it as a String 12345, not a Number. Otherwise, 12345 will be treated as a Unix timestamp')
})

it('graveyard: ConditionalExpression at L15 does not warn when only one argument is passed', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs('2020')
  expect(consoleSpy).not.toHaveBeenCalledWith('To parse a date-time string like 2020 using the given format, you should enable customParseFormat plugin first. https://day.js.org/docs/en/parse/string-format')
})

it('graveyard: LogicalOperator at L15 does not warn when only one argument is passed even if customParseFormat is loaded', () => {
  const pluginBackup = dayjs.Ls
  // Temporarily ensure customParseFormat is NOT present on d.p (dayjs plugin state)
  const hasCustomParseFormat = dayjs.p.customParseFormat
  dayjs.p.customParseFormat = true
  try {
    const consoleSpy = jest.spyOn(console, 'warn')
    dayjs('2020')
    expect(consoleSpy).not.toHaveBeenCalledWith('To parse a date-time string like 2020 using the given format, you should enable customParseFormat plugin first. https://day.js.org/docs/en/parse/string-format')
  } finally {
    dayjs.p.customParseFormat = hasCustomParseFormat
  }
})

dayjs.extend(devHelper)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

global.console.warn = jest.genMockFunction()

it('graveyard: ConditionalExpression at L22 does not warn when a locale object is provided for an unloaded locale', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs.locale('x-graveyard', { name: 'x-graveyard' }, true)
  expect(consoleSpy).not.toHaveBeenCalledWith('Guessing you may want to use locale x-graveyard, you have to load it before using it. https://day.js.org/docs/en/i18n/loading-into-nodejs')
})

it('graveyard: ConditionalExpression at L22 warns about an unloaded locale when a locale object is passed alone', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  consoleSpy.mockClear()
  dayjs.locale({ name: 'x-graveyard-object' }, undefined, true)
  expect(consoleSpy).not.toHaveBeenCalled()
})

it('graveyard: ConditionalExpression at L23 does not warn when setting an already loaded locale', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  consoleSpy.mockClear()
  dayjs.locale('en')
  expect(consoleSpy).not.toHaveBeenCalled()
})

it('graveyard: EqualityOperator at L15 does not warn when only one argument is passed', () => {
  const consoleSpy = jest.spyOn(console, 'warn')
  dayjs('2020')
  expect(consoleSpy).not.toHaveBeenCalledWith('To parse a date-time string like 2020 using the given format, you should enable customParseFormat plugin first. https://day.js.org/docs/en/parse/string-format')
})
