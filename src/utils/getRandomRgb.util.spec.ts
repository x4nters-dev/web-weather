import { describe, it, expect, vi } from 'vitest'
import { getRandomRgb } from './getRandomRgb.util'

describe('getRandomRgb', () => {
    it('should return an array of length 3', () => {
        const result = getRandomRgb()
        expect(result).toHaveLength(3)
    })

    it('should return numbers in range 0 to 199', () => {
        const [r, g, b] = getRandomRgb()
        expect(r).toBeGreaterThanOrEqual(0)
        expect(r).toBeLessThan(200)
        expect(g).toBeGreaterThanOrEqual(0)
        expect(g).toBeLessThan(200)
        expect(b).toBeGreaterThanOrEqual(0)
        expect(b).toBeLessThan(200)
    })

    it('should return integers', () => {
        const [r, g, b] = getRandomRgb()
        expect(Number.isInteger(r)).toBe(true)
        expect(Number.isInteger(g)).toBe(true)
        expect(Number.isInteger(b)).toBe(true)
    })

    it('should return predictable values when Math.random is mocked', () => {
        vi.spyOn(Math, 'random')
            .mockReturnValueOnce(0.5)
            .mockReturnValueOnce(0.6)
            .mockReturnValueOnce(0.7)

        const result = getRandomRgb()

        expect(result).toEqual([
            Math.floor(0.5 * 200),
            Math.floor(0.6 * 200),
            Math.floor(0.7 * 200),
        ])

        vi.restoreAllMocks()
    })
})