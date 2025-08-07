import { dailyParametersConfig } from "@/constants/dailyParametersConfig.const";
import { Grid } from "@mui/material";
import { ParamCard } from "./ParamCard";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { ForecastEntryType } from "@/types/forecastEntry.type";

const preSize = { xs: 12, md: 8 };
const cardSize = { xs: 12, sm: 6, md: 4 };

type ForecastTilesProps = {
  todayItem: ForecastEntryType<DailyParameterEnum>;
};

export function ForecastTiles({ todayItem }: ForecastTilesProps) {
  return todayItem
    ? Object.values(dailyParametersConfig).map((param) => (
        <Grid key={param.key} size={param.wide ? preSize : cardSize}>
          <ParamCard param={{ ...param, value: todayItem[param.key] }} />
        </Grid>
      ))
    : null;
}
