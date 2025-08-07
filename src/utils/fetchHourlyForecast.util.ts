import { fetchWeatherApi } from 'openmeteo';
import { openMeteoApiUrl } from "@/constants/openMeteoApiUrl.const";
import { hourlyParameters } from '@/constants/hourlyParameters.const';

type FetchForecastProps = {
    longitude: number | string
    latitude: number | string
    forecastDays: number
}

export async function fetchHourlyForecast({ latitude, longitude, forecastDays }: FetchForecastProps) {
    return await fetchWeatherApi(openMeteoApiUrl, {
        latitude, longitude, hourly: hourlyParameters, forecast_days: forecastDays, hourly_interval: 6
    })
}