import { dailyParametersConfig } from "@/constants/dailyParametersConfig.const";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import type { Layer, MapViewState, PickingInfo } from "@deck.gl/core";
import { DeckGL } from "@deck.gl/react";
import { useCallback } from "react";
import { Map as MapContainer } from "react-map-gl/maplibre";

type UiMapProps = {
  initialViewState: Partial<MapViewState>;
  layers: (Layer | null)[];
  controller?: boolean;
  children?: React.ReactNode;
};

export function UiMap({
  layers,
  initialViewState,
  controller,
  children,
}: UiMapProps) {
  const getTooltip = useCallback((info: PickingInfo<object>) => {
    if (!info.object) return null;

    const param = (info.object as { param: string }).param;
    if (!param) return null;

    const value = (info.object as { value: number })?.value;
    const { unit, valueFormatter } =
      dailyParametersConfig[param as DailyParameterEnum];

    return `${param}: ${valueFormatter?.(value) ?? value} ${unit}`;
  }, []);

  return (
    <DeckGL
      style={{
        position: "relative",
        inset: "0",
        height: "100%",
        width: "100%",
      }}
      controller={controller}
      layers={layers}
      initialViewState={initialViewState}
      getTooltip={getTooltip}
    >
      <MapContainer
        mapStyle={"https://tiles.openfreemap.org/styles/positron"}
      />
      {children}
    </DeckGL>
  );
}
