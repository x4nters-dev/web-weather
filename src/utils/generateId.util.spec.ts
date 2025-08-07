import { describe, it, expect } from 'vitest'
import { generateId } from './generateId.util'

describe('generateId', () => {
    it('should return a non-empty string', () => {
        const id = generateId()
        expect(typeof id).toBe('string')
        expect(id.length).toBeGreaterThan(0)
    })

    it('should generate different ids on subsequent calls', () => {
        const id1 = generateId()
        const id2 = generateId()
        expect(id1).not.toBe(id2)
    })
})