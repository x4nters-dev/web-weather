import { describe, it, expect } from 'vitest'
import { generateForecastGrid } from './generateForecastGrid.util'

describe('generateForecastGrid', () => {
    it('should return the correct number of points', () => {
        const gridSize = 3
        const result = generateForecastGrid({
            longitude: 0,
            latitude: 0,
            cellSize: 1,
            gridSize,
        })
        expect(result.length).toBe(gridSize * gridSize)
    })

    it('should generate points with correct longitude and latitude', () => {
        const props = {
            longitude: 10,
            latitude: 20,
            cellSize: 2,
            gridSize: 3,
        }

        const points = generateForecastGrid(props)

        expect(points[0]).toEqual({ longitude: 8, latitude: 19 })
        expect(points[8]).toEqual({ longitude: 12, latitude: 21 })
    })

    it('should work with even gridSize', () => {
        const props = {
            longitude: 0,
            latitude: 0,
            cellSize: 1,
            gridSize: 4,
        }
        const points = generateForecastGrid(props)
        expect(points.length).toBe(16)
        expect(points[0]).toEqual({ longitude: -2, latitude: -1 })
        expect(points[15]).toEqual({ longitude: -2 + 3 * 1, latitude: -1 + 3 * 1 / 2 }) // ostatni punkt (3,3)
    })
})