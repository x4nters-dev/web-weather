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
import zoomPlugin from "chartjs-plugin-zoom";
import { chartOptions } from "@/constants/chartOptions.const";
import { useForecastChartSeries } from "@/hooks/useForecastChartSeries.hook";

Chart.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Title,
  Filler,
  zoomPlugin
);

export default function ForecastChart() {
  const hourlyForecast = useHourlyForecastQuery();
  const data = useForecastChartSeries({ forecast: hourlyForecast.data });

  // @ts-expect-error type of options
  return <Line data={data} options={chartOptions} />;
}
