import { useQuery } from "@tanstack/react-query"
import { useGeolocation } from "../useGeolocation"
import { parseForcastResponse } from "@/utils/parseForecastResponse.util"
import { hourlyParameters } from "@/constants/hourlyParameters.const"
import { fetchHourlyForecast } from "@/utils/fetchHourlyForecast.util"

export function useHourlyForecastQuery() {
    const { coords } = useGeolocation()

    return useQuery({
        queryKey: ['forecast', 'hourly', coords?.longitude, coords?.latitude],
        queryFn: async () => {
            const response = await fetchHourlyForecast({ latitude: coords!.latitude, longitude: coords!.longitude, forecastDays: 14 })

            return parseForcastResponse({
                mode: 'hourly',
                params: hourlyParameters,
                response
            })
        },
        enabled: Boolean(coords?.latitude && coords?.longitude),
        retry: false,
        refetchOnWindowFocus: false,
        refetchInterval: false,
    })
}