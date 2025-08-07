"use client";

import { Box } from "@mui/material";
import { UiMap } from "../ui/UiMap";
import { useInitialMapViewState } from "@/hooks/useInitialMapViewState.hook";
import { useWeatherHeatmapLayers } from "@/hooks/layers/useWeatherHeatMapLayers.hook";
import { useMemo, useState } from "react";
import { UiParametersSwitch } from "../ui/UiParametersSwitch";
import { dailyParameters } from "@/constants/dailyParameters.const";

export default function WeatherMap() {
  const { initialMapViewState } = useInitialMapViewState();
  const [activeParameters, setActiveParameters] = useState<string[]>([]);
  const heatmapLayers = useWeatherHeatmapLayers({
    activeParameters,
  });

  const layers = useMemo(() => [...heatmapLayers], [heatmapLayers]);

  function onParameterChecked(parameter: string, checked: boolean): void {
    if (checked) setActiveParameters((prev) => [...prev, parameter]);
    else setActiveParameters((prev) => prev.filter((p) => p !== parameter));
  }

  return (
    <>
      <Box position={"absolute"} sx={{ inset: 0 }}>
        <UiMap
          controller
          layers={layers}
          initialViewState={initialMapViewState}
        />
      </Box>
      <Box position={"absolute"} left={6} top={74}>
        <UiParametersSwitch
          activeParameters={activeParameters}
          onParameterChecked={onParameterChecked}
          parameters={dailyParameters}
        />
      </Box>
    </>
  );
}
