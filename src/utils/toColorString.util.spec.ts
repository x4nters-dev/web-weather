import { describe, it, expect } from 'vitest'
import { toColorString } from './toColorString.util'

describe('toColorString', () => {
    it('correctly formats RGB array and opacity to rgba string', () => {
        expect(toColorString([255, 100, 50], 0.5)).toBe('rgba(255, 100, 50, 0.5)')
        expect(toColorString([0, 0, 0], 1)).toBe('rgba(0, 0, 0, 1)')
        expect(toColorString([10, 20, 30], 0)).toBe('rgba(10, 20, 30, 0)')
    })
})