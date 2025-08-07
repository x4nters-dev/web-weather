import { describe, it, expect } from 'vitest'
import { parseForcastResponse } from './parseForecastResponse.util'
import { DailyParameterEnum } from '@/enums/dailyParameter.enum'
import { HourlyParameterEnum } from '@/enums/hourlyParameter.enum'

type VariableMock = {
    valuesArray: () => number[]
}

type EntryMock = {
    time: () => number
    timeEnd: () => number
    interval: () => number
    variables: (i: number) => VariableMock | null
}

type RowMock = {
    utcOffsetSeconds: () => number
    daily?: () => EntryMock | null
    hourly?: () => EntryMock | null
}

describe('parseForcastResponse', () => {
    function createEntryMock(paramsCount: number, start: number, end: number, interval: number, values: number[][]): EntryMock {
        return {
            time: () => start,
            timeEnd: () => end,
            interval: () => interval,
            variables: (i: number) => ({
                valuesArray: () => values[i],
            }),
        }
    }

    function createRowMock(mode: 'daily' | 'hourly', entry: EntryMock, utcOffset: number): RowMock {
        return {
            utcOffsetSeconds: () => utcOffset,
            daily: mode === 'daily' ? () => entry : undefined,
            hourly: mode === 'hourly' ? () => entry : undefined,
        }
    }

    it('parses daily forecast response correctly', () => {
        const params = [DailyParameterEnum.temperature_2m_max, DailyParameterEnum.rain_sum]

        const startTime = 1000
        const endTime = 16000
        const interval = 3000

        const values = [
            [25, 26, 27, 28, 29],  // temperature_2m_max values
            [0, 1, 0.5, 0, 0.2],   // rain_sum values
        ]

        const entry = createEntryMock(params.length, startTime, endTime, interval, values)
        const row = createRowMock('daily', entry, 0)

        const forecast = parseForcastResponse({ response: [row], params, mode: 'daily' })

        // Time array length should be (end - start) / interval = (16000-1000)/3000 = 5
        expect(forecast.time).toHaveLength(5)
        expect(forecast.time![0]).toEqual(new Date((startTime + 0 * interval + 0) * 1000))
        expect(forecast.time![4]).toEqual(new Date((startTime + 4 * interval + 0) * 1000))

        expect(forecast.temperature_2m_max).toEqual(values[0])
        expect(forecast.rain_sum).toEqual(values[1])
    })

    it('parses hourly forecast response correctly with utc offset', () => {
        const params = [HourlyParameterEnum.temperature_2m, HourlyParameterEnum.rain]

        const startTime = 3600  // e.g. 1 hour after epoch
        const endTime = 12600   // 3 hours later
        const interval = 3000   // 50 minutes

        const utcOffset = 3600  // 1 hour offset in seconds

        const values = [
            [20, 21, 22],  // temperature_2m values
            [0, 0.1, 0.2], // rain values
        ]

        const entry = createEntryMock(params.length, startTime, endTime, interval, values)
        const row = createRowMock('hourly', entry, utcOffset)

        const forecast = parseForcastResponse({ response: [row], params, mode: 'hourly' })

        expect(forecast.time).toHaveLength(3)
        expect(forecast.time![0]).toEqual(new Date((startTime + utcOffset) * 1000))
        expect(forecast.time![2]).toEqual(new Date((startTime + 2 * interval + utcOffset) * 1000))

        expect(forecast.temperature_2m).toEqual(values[0])
        expect(forecast.rain).toEqual(values[1])
    })

    it('throws error on invalid mode', () => {
        const row = {
            utcOffsetSeconds: () => 0,
            daily: () => null,
            hourly: () => null,
        }
        const params = [DailyParameterEnum.temperature_2m_max]

        expect(() => parseForcastResponse({ response: [row], params, mode: 'invalid' as any })).toThrow('invalid forecast mode')
    })
})