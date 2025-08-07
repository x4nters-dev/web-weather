import { describe, it, expect } from 'vitest'
import { hexToRgb } from './hexToRgba.util'

describe('hexToRgb', () => {
    it('should convert #000000 to [0, 0, 0]', () => {
        expect(hexToRgb('#000000')).toEqual([0, 0, 0])
    })

    it('should convert #FFFFFF to [255, 255, 255]', () => {
        expect(hexToRgb('#FFFFFF')).toEqual([255, 255, 255])
    })

    it('should convert #123456 to correct rgb', () => {
        expect(hexToRgb('#123456')).toEqual([18, 52, 86])
    })

    it('should convert lowercase hex correctly', () => {
        expect(hexToRgb('#abcdef')).toEqual([171, 205, 239])
    })

    it('should throw or produce something on invalid input', () => {
        // Since the function does not validate input,
        // parseInt might return NaN, so the result is [NaN, NaN, NaN]
        expect(() => hexToRgb('123456')).not.toThrow()
        expect(hexToRgb('123456')).toEqual([NaN, NaN, NaN])
    })
})