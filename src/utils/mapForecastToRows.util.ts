import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";
import { ForecastEntryType } from "@/types/forecastEntry.type";
import { ForecastResponseType } from "@/types/forecastResponse.type";
import { generateId } from "./generateId.util";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";

export function mapForecastResponseToRows<T extends DailyParameterEnum | HourlyParameterEnum>(forecast: ForecastResponseType<T>, params: T[]): ForecastEntryType<T>[] {
    const result: ForecastEntryType<T>[] = []

    for (let i = 0; i < forecast.time!.length; i++) {
        const extracted = extractParams(forecast, [...params, 'time'], i)
        result.push({ ...extracted, id: generateId() })
    }

    return result
}


function extractParams<T extends DailyParameterEnum | HourlyParameterEnum>(forecast: ForecastResponseType<T>, params: (T | 'time')[], index: number): ForecastEntryType<T> {
    return params.reduce((acc, param) => {
        acc[param] = forecast[param]![index]

        return acc
    }, {} as ForecastEntryType<T>)
}