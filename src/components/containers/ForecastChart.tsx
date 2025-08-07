"use client";

import { useHourlyForecastQuery } from "@/hooks/queries/useHourlyForecastQuery";
import { useForecastChartSeries } from "@/hooks/useForecastChartSeries.hook";
import { UiChart } from "../ui/UiChart";

export function ForecastChart() {
  const hourlyForecast = useHourlyForecastQuery();
  const data = useForecastChartSeries({ forecast: hourlyForecast.data });

  return <UiChart data={data} />;
}
