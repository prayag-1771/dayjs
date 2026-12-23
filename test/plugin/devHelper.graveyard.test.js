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
