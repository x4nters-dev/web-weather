"use client";

import { CircularProgress, Grid } from "@mui/material";
import { ForecastTable } from "../ui/ForecastTable";
import { useDailyForecastQuery } from "@/hooks/queries/useDailyForecastQuery";
import { useMemo } from "react";
import { ForecastTiles } from "../ui/ForecastTiles";
import { useMappedRows } from "@/hooks/useMappedRows.hook";

export default function Dashboard() {
  const forecastQuery = useDailyForecastQuery();
  const items = useMappedRows({ response: forecastQuery.data });
  const todayItem = useMemo(() => items[0] ?? null, [items]);

  return (
    <Grid container spacing={1}>
      {forecastQuery.isLoading && <CircularProgress />}
      <ForecastTiles todayItem={todayItem} />
      <ForecastTable items={items} />
    </Grid>
  );
}
