import { fetchWeatherApi } from 'openmeteo';
import { openMeteoApiUrl } from "@/constants/openMeteoApiUrl.const";
import { hourlyParameters } from '@/constants/hourlyParameters.const';

type FetchForecastProps = {
    longitude: number | string
    latitude: number | string
}

export async function fetchHourlyForecast({ latitude, longitude }: FetchForecastProps) {
    return await fetchWeatherApi(openMeteoApiUrl, {
        latitude, longitude, hourly: hourlyParameters, forecast_days: 14
    })
}