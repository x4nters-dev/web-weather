import { fetchWeatherApi } from 'openmeteo';
import { openMeteoApiUrl } from "@/constants/openMeteoApiUrl.const";
import { dailyParameters } from '@/constants/dailyParameters.const';

type FetchForecastProps = {
    longitude: number | string
    latitude: number | string
    forecastDays: number
}

export async function fetchDailyForecast({ latitude, longitude, forecastDays }: FetchForecastProps) {
    return await fetchWeatherApi(openMeteoApiUrl, {
        latitude, longitude, daily: dailyParameters, forecast_days: forecastDays
    })
}