"use client";

import { useHourlyForecastQuery } from "@/hooks/queries/useHourlyForecastQuery";
import {
  Chart,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Legend,
  Title,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { chartOptions } from "@/constants/chartOptions.const";
import { useForecastChartSeries } from "@/hooks/useForecastChartSeries.hook";
import { useEffect } from "react";

Chart.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Title,
  Filler
);

export function ForecastChart() {
  const hourlyForecast = useHourlyForecastQuery();
  const data = useForecastChartSeries({ forecast: hourlyForecast.data });

  /**
   * Register zoom plugin after server render
   */
  useEffect(() => {
    const plugins = Chart?.registry?.plugins;
    if (typeof window !== "undefined" && plugins && !plugins.get("zoom")) {
      import("chartjs-plugin-zoom").then((plugin) => {
        Chart.register(plugin.default);
      });
    }
  }, []);

  // @ts-expect-error type of options
  return <Line data={data} options={chartOptions} />;
}
