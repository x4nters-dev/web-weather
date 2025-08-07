import { describe, it, expect, vi } from 'vitest'
import * as generateIdModule from './generateId.util'
import { DailyParameterEnum } from '@/enums/dailyParameter.enum'
import { HourlyParameterEnum } from '@/enums/hourlyParameter.enum'
import { ForecastEntryType } from '@/types/forecastEntry.type'
import { ForecastResponseType } from '@/types/forecastResponse.type'
import { mapForecastResponseToRows } from './mapForecastToRows.util'

describe('mapForecastResponseToRows', () => {
    it('should map forecast response to rows correctly for hourly parameters', () => {
        const forecast: ForecastResponseType<HourlyParameterEnum> = {
            time: [new Date('2025-08-07T00:00'), new Date('2025-08-07T01:00')],
            temperature_2m: [20, 21],
            rain: [0, 0.1],
        }

        const params: HourlyParameterEnum[] = [HourlyParameterEnum.temperature_2m, HourlyParameterEnum.rain]

        const mockIds = ['id1', 'id2']
        let callCount = 0
        vi.spyOn(generateIdModule, 'generateId').mockImplementation(() => mockIds[callCount++])

        const result: ForecastEntryType<HourlyParameterEnum>[] = mapForecastResponseToRows(forecast, params)

        expect(result).toHaveLength(2)
        expect(result[0]).toEqual({
            time: new Date('2025-08-07T00:00'),
            temperature_2m: 20,
            rain: 0,
            id: 'id1',
        })
        expect(result[1]).toEqual({
            time: new Date('2025-08-07T01:00'),
            temperature_2m: 21,
            rain: 0.1,
            id: 'id2',
        })

        vi.restoreAllMocks()
    })

    it('should map forecast response to rows correctly for daily parameters', () => {
        const forecast: ForecastResponseType<DailyParameterEnum> = {
            time: [new Date('2025-08-07'), new Date('2025-08-08')],
            temperature_2m_max: [25, 26],
            rain_sum: [1, 0.5],
        }

        const params: DailyParameterEnum[] = [DailyParameterEnum.temperature_2m_max, DailyParameterEnum.rain_sum]

        vi.spyOn(generateIdModule, 'generateId').mockReturnValue('static-id')

        const result: ForecastEntryType<DailyParameterEnum>[] = mapForecastResponseToRows(forecast, params)

        expect(result).toHaveLength(2)
        expect(result[0]).toEqual({
            time: new Date('2025-08-07'),
            temperature_2m_max: 25,
            rain_sum: 1,
            id: 'static-id',
        })
        expect(result[1]).toEqual({
            time: new Date('2025-08-08'),
            temperature_2m_max: 26,
            rain_sum: 0.5,
            id: 'static-id',
        })

        vi.restoreAllMocks()
    })
})