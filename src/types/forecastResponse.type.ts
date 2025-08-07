import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";

export type ForecastResponseType<T extends HourlyParameterEnum | DailyParameterEnum> = Record<'time' | T, Date[] | Float32Array<ArrayBufferLike> | number[] | null> 