import {
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Title,
  Filler,
  Chart,
  ChartData,
} from "chart.js";
import { useEffect } from "react";
import { Line } from "react-chartjs-2";
import { chartOptions } from "@/constants/chartOptions.const";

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

type UiChartProps = {
  data: ChartData<"line", Date[] | Float32Array<ArrayBufferLike>, unknown>;
};

export function UiChart({ data }: UiChartProps) {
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
