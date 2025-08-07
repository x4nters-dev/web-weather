import dynamic from "next/dynamic";

const ForecastChart = dynamic(
  () => import("@/components/containers/ForecastChart"),
  {
    ssr: false,
  }
);

export default function ChartPage() {
  return <ForecastChart />;
}
