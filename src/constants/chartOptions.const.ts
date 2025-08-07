import { AnimationsSpec, ChartOptions } from 'chart.js';

export const chartOptions: ChartOptions = {
    animations: false as unknown as AnimationsSpec<"line">,
    responsive: true,
    plugins: {
        legend: {
            display: true,
            position: "bottom" as const,
        },
        tooltip: {
            callbacks: {
                title: (items) => items.at(0)?.label,
                label: (item) => {
                    const label = item.dataset.label || "";
                    const value = item.formattedValue;

                    return `${label}: ${value}`;
                },
            },
        },
        zoom: {
            pan: {
                enabled: true,
                mode: "x",
            },
            zoom: {
                wheel: {
                    enabled: true,
                },
                pinch: {
                    enabled: true,
                },
                mode: "x",
            },
        },
    },
    scales: {
        x: {
            ticks: {
                maxTicksLimit: 6,
                autoSkip: true,
            },
        },
    },
}