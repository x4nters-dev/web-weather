import { DailyParameterEnum } from '@/enums/dailyParameter.enum';
import { HourlyParameterEnum } from '@/enums/hourlyParameter.enum';
import { ForecastResponseType } from '@/types/forecastResponse.type';
import { WeatherApiResponse } from '@openmeteo/sdk/weather-api-response.js';

type ParseForcastResponseProps<T extends DailyParameterEnum | HourlyParameterEnum> = {
    response: WeatherApiResponse[]
    params: T[]
    mode: 'daily' | 'hourly'
}

export function parseForcastResponse<T extends DailyParameterEnum | HourlyParameterEnum>(props: ParseForcastResponseProps<T>): ForecastResponseType<T> {
    const row = props.response[0]
    const utcOffsetSeconds = row.utcOffsetSeconds()

    let entry;
    switch (props.mode) {
        case 'daily':
            entry = row.daily()!
            break
        case 'hourly':
            entry = row.hourly()!
            break
        default:
            throw Error('invalid forecast mode')
    }

    const paramValues = props.params.reduce((acc, p) => {
        acc[p] = []
        return acc
    }, {} as Record<T, []>)

    const forecast: ForecastResponseType<T> = {
        time: [...Array((Number(entry.timeEnd()) - Number(entry.time())) / entry.interval())].map(
            (_, i) => new Date((Number(entry.time()) + i * entry.interval() + utcOffsetSeconds) * 1000)
        ),
        ...paramValues,
    }

    for (let i = 0; i < props.params.length; i++) {
        const param = props.params[i]
        forecast[param] = entry.variables(i)!.valuesArray()
    }

    return forecast
}