import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";

export type ForecastEntryType<T extends HourlyParameterEnum | DailyParameterEnum> = Record<'time' | 'id' | T, number | Date | string>