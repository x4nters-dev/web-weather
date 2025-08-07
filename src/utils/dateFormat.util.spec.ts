import { describe, it, expect } from 'vitest'
import { dateFormat } from './dateFormat.util'

describe('dateFormat', () => {
    it('should return empty string if value is falsy', () => {
        expect(dateFormat(null as any)).toBe('')
        expect(dateFormat(undefined as any)).toBe('')
        expect(dateFormat('' as any)).toBe('')
        expect(dateFormat(0 as any)).toBe('')
    })

    it('should format date in "day" mode by default', () => {
        const date = new Date('2023-08-07T12:34:56')
        expect(dateFormat(date)).toBe('2023-08-07')
    })

    it('should format date in "day" mode explicitly', () => {
        const date = new Date('2023-08-07T12:34:56')
        expect(dateFormat(date, 'day')).toBe('2023-08-07')
    })

    it('should format date in "time" mode', () => {
        const date = new Date('2023-08-07T12:34:56')
        expect(dateFormat(date, 'time')).toBe('2023-08-07 12:34')
    })

    it('should accept date as timestamp number', () => {
        const timestamp = new Date('2023-08-07T12:34:56').getTime()
        expect(dateFormat(timestamp, 'day')).toBe('2023-08-07')
        expect(dateFormat(timestamp, 'time')).toBe('2023-08-07 12:34')
    })

    it('should accept date as ISO string', () => {
        const iso = '2023-08-07T12:34:56.000Z'
        expect(dateFormat(iso, 'day')).toBe('2023-08-07')
        expect(dateFormat(iso, 'time')).toBe('2023-08-07 12:34')
    })

    it('should throw error for invalid mode', () => {
        expect(() => dateFormat(new Date(), 'invalid' as any)).toThrow('invalid date format mode')
    })
})