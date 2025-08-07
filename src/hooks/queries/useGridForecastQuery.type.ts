import { dailyParameters } from "@/constants/dailyParameters.const";
import { fetchDailyForecast } from "@/utils/fetchDailyForecast.util";
import { parseForcastResponse } from "@/utils/parseForecastResponse.util";
import { useQueries } from "@tanstack/react-query";

type UseGridForecastQueryProps = {
    grid: { longitude: number, latitude: number }[]
}

export function useGridForecastQuery(props: UseGridForecastQueryProps) {
    return useQueries({
        queries: props.grid.map(cell => ({
            queryKey: ['forecast', 'daily', cell.longitude, cell.latitude],
            queryFn: async () => {
                const response = await fetchDailyForecast({
                    forecastDays: 1,
                    latitude: cell.latitude,
                    longitude: cell.longitude
                })

                const forecast = parseForcastResponse({
                    mode: 'daily',
                    params: dailyParameters,
                    response
                })

                return { forecast, cell }
            },
        })),
    })
}