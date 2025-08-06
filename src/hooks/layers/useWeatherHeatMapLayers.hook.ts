'use client'

import { useMemo } from "react";
import { generateForecastGrid } from "@/utils/generateForecastGrid.util";
import { useGeolocation } from "../useGeolocation";
import { useGridForecastQuery } from "../queries/useGridForecastQuery.type";
import { dailyParameters } from "@/constants/dailyParameters.const";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { ScatterplotLayer } from '@deck.gl/layers';

type UseWeatherHeatmapLayersProps = {
    activeParameter: string
}

export function useWeatherHeatmapLayers(props: UseWeatherHeatmapLayersProps) {
    const { coords } = useGeolocation()


    const forecastGrid = useMemo(() => {
        if (!coords) return []

        return generateForecastGrid({
            latitude: coords.latitude,
            longitude: coords.longitude,
            cellSize: 0.5,
            gridSize: 4
        })
    }, [coords])

    const gridForecastQuery = useGridForecastQuery({
        grid: forecastGrid,
    })

    const layersData = useMemo(() => {
        if (!dailyParameters) return {}

        const result: Record<string, { id: string, data: { position: [number, number], value: number }[] }> = {}

        for (const param of dailyParameters) {
            result[param] = { id: param, data: [] }
        }


        for (const query of gridForecastQuery) {
            if (!query.data) continue

            const { cell, forecast } = query.data
            const params = Object.keys(forecast) as (DailyParameterEnum | 'time')[]

            for (const param of params) {
                if (param === 'time') continue

                result[param].data.push({
                    position: [cell.longitude, cell.latitude],
                    value: Number(forecast[param]![0])
                })
            }
        }

        return result
    }, [gridForecastQuery])

    return useMemo(() => {
        const layer = layersData?.[props.activeParameter]

        if (!layer) return null

        return new ScatterplotLayer({
            id: layer.id,
            data: layer.data,
            getPosition: d => d.position,
            getFillColor: d => d.value,
            updateTriggers: {
                getPosition: [layer, props.activeParameter],
                getFillColor: [layer, props.activeParameter],
            },
            getRadius: 16,
            radiusMinPixels: 5,
            radiusUnits: 'pixels',
            pickable: true,
        })
    }, [layersData, props.activeParameter])
}
