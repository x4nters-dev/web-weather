'use client'

import { useMemo } from "react";
import { generateForecastGrid } from "@/utils/generateForecastGrid.util";
import { useGeolocation } from "../useGeolocation";
import { useGridForecastQuery } from "../queries/useGridForecastQuery.type";
import { dailyParameters } from "@/constants/dailyParameters.const";
import { Layer } from "@deck.gl/core";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { ScatterplotLayer } from '@deck.gl/layers';
import { dailyParametersConfig } from "@/constants/dailyParametersConfig.const";
import { ParameterStatusEnum } from "@/enums/parameterStatus.enum";
import { statusColor } from "@/constants/statusColors.const";
import { hexToRgb } from "@/utils/hexToRgba.util";

type UseWeatherHeatmapLayersProps = {
    activeParameters: string[]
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

        const result: Record<string, { id: string, data: { position: [number, number], value: number, param: string }[] }> = {}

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
                    value: Number(forecast[param]![0]),
                    param,
                })
            }
        }

        return result
    }, [gridForecastQuery])

    return useMemo(() => {
        const layers: Layer[] = []

        for (const layer of Object.values(layersData)) {
            layers.push(new ScatterplotLayer({
                id: layer.id,
                data: layer.data,
                getPosition: d => d.position,
                getFillColor: d => {
                    const config = dailyParametersConfig[layer.id as DailyParameterEnum]
                    const status = config.statusGetter?.(d.value) || ParameterStatusEnum.normal

                    return hexToRgb(statusColor[status])
                },
                updateTriggers: {
                    getPosition: [layersData, props.activeParameters],
                    getFillColor: [layersData, props.activeParameters],
                },
                getRadius: 16,
                radiusMinPixels: 5,
                radiusUnits: 'pixels',
                pickable: true,
                visible: props.activeParameters.includes(layer.id),
            }))
        }

        return layers
    }, [layersData, props.activeParameters])
}