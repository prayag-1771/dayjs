import MockDate from 'mockdate'
import moment from 'moment'
import dayjs from '../../src'
import updateLocale from '../../src/plugin/updateLocale'
import localizedFormat from '../../src/plugin/localizedFormat'
import '../../src/locale/zh-cn'

dayjs.extend(updateLocale)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

describe('Update locale graveyard', () => {
  it('graveyard: ConditionalExpression at L5 non-existent locale with customConfig', () => {
    const result = dayjs.updateLocale('non-existent-locale-xyz', { months: [] })
    expect(result).toBeUndefined()
  })
})
