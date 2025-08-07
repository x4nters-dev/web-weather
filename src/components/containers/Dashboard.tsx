"use client";

import { CircularProgress, Grid } from "@mui/material";
import { ForecastTable } from "../ui/ForecastTable";
import { ParamCard } from "../ui/ParamCard";
import { useDailyForecastQuery } from "@/hooks/queries/useDailyForecastQuery";
import { useMemo } from "react";
import { mapForecastResponseToRows } from "@/utils/mapForecastToRows.util";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { dailyParameters } from "@/constants/dailyParameters.const";
import { dailyParametersConfig } from "@/constants/dailyParametersConfig.const";

const preSize = { xs: 12, md: 8 };
const cardSize = { xs: 12, sm: 6, md: 4 };

export default function Dashboard() {
  const forecastQuery = useDailyForecastQuery();

  const items = useMemo(() => {
    if (!forecastQuery.data) return [];

    return mapForecastResponseToRows<DailyParameterEnum>(
      forecastQuery.data,
      dailyParameters
    );
  }, [forecastQuery.data]);

  const todayItem = useMemo(() => items[0] ?? null, [items]);

  return (
    <Grid container spacing={1}>
      {forecastQuery.isLoading && <CircularProgress />}
      {todayItem &&
        Object.values(dailyParametersConfig).map((param) => (
          <Grid key={param.key} size={param.wide ? preSize : cardSize}>
            <ParamCard param={{ ...param, value: todayItem[param.key] }} />
          </Grid>
        ))}

      <Grid size={12}>
        <ForecastTable items={items} />
      </Grid>
    </Grid>
  );
}
