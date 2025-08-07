import { useQuery } from "@tanstack/react-query"
import { useGeolocation } from "../useGeolocation"
import { parseForcastResponse } from "@/utils/parseForecastResponse.util"
import { fetchDailyForecast } from "@/utils/fetchDailyForecast.util"
import { dailyParameters } from "@/constants/dailyParameters.const"

export function useDailyForecastQuery() {
    const { coords } = useGeolocation()

    return useQuery({
        queryKey: ['forecast', 'daily', coords?.longitude, coords?.latitude],
        queryFn: async () => {
            const response = await fetchDailyForecast({ latitude: coords!.latitude, longitude: coords!.longitude, forecastDays: 14 })

            return parseForcastResponse({
                mode: 'daily',
                params: dailyParameters,
                response
            })
        },
        enabled: Boolean(coords?.latitude && coords?.longitude),
        retry: false,
        refetchOnWindowFocus: false,
        refetchInterval: false,
    })
}