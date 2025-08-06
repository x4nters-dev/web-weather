"use client";

import { Box } from "@mui/material";
import { UiMap } from "../ui/UiMap";
import { useInitialMapViewState } from "@/hooks/useInitialMapViewState.hook";
import { useWeatherHeatmapLayers } from "@/hooks/layers/useWeatherHeatMapLayers.hook";
import { useMemo, useState } from "react";
import { UiParametersSwitch } from "../ui/UiParametersSwitch";
import { dailyParameters } from "@/constants/dailyParameters.const";

export function WeatherMap() {
  const { initialMapViewState } = useInitialMapViewState();
  const [activeParameter, setActiveParameter] = useState<string>("");
  const heatmapLayer = useWeatherHeatmapLayers({
    activeParameter,
  });

  const layers = useMemo(() => [heatmapLayer], [heatmapLayer]);

  return (
    <Box position={"absolute"} sx={{ inset: 0 }}>
      <UiMap
        controller
        layers={layers}
        initialViewState={initialMapViewState}
      />
      <Box position={"absolute"} left={10} top={100}>
        <UiParametersSwitch
          activeParameter={activeParameter}
          setActiveParameter={setActiveParameter}
          parameters={dailyParameters}
        />
      </Box>
    </Box>
  );
}
