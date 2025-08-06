import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";
import { ForecastEntryType } from "@/types/forecastEntry.type";
import { isWithinInterval } from 'date-fns';

export function getEntriesBetweenDates<T extends HourlyParameterEnum | DailyParameterEnum>(entries: ForecastEntryType<T>[], start: Date, end: Date): ForecastEntryType<T>[] {
    return entries.filter(entry => isWithinInterval(entry.time, {
        start,
        end
    }))
} 