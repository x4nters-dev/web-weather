'use client'

import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";
import { ForecastResponseType } from "@/types/forecastResponse.type";
import { dateFormat } from "@/utils/dateFormat.util";
import { getRandomRgb } from "@/utils/getRandomRgb.util";
import { toColorString } from "@/utils/toColorString.util";
import { ChartData } from "chart.js";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

type UseForecastChartSeriesProps = {
    forecast: ForecastResponseType<HourlyParameterEnum> | undefined
}

export function useForecastChartSeries({ forecast }: UseForecastChartSeriesProps): ChartData<"line", Date[] | Float32Array<ArrayBufferLike>> {
    const t = useTranslations()

    return useMemo(() => {
        if (!forecast)
            return {
                datasets: [],
                labels: [],
            };

        const datasets = Object.entries(forecast)
            .filter(([param]) => param !== "time")
            .map(([param, values]) => {
                const color = getRandomRgb();

                return {
                    label: t(param),
                    data: values ?? [],
                    borderColor: toColorString(color, 0.7),
                    backgroundColor: toColorString(color, 0.3),
                    tension: 0.4,
                    pointRadius: 1,
                };
            });

        const labels = (forecast.time as Date[])?.map((t) =>
            dateFormat(t, "time")
        );

        return { datasets, labels };
    }, [forecast]);
}