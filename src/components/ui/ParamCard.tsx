"use client";

import { Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import { statusColor } from "@/constants/statusColors.const";
import type { ParameterConfigType } from "@/types/parameterConfig.type";
import { ParameterStatusEnum } from "@/enums/parameterStatus.enum";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { useTranslations } from "next-intl";

type ParamCardProps = {
  param: ParameterConfigType<DailyParameterEnum>;
};

export function ParamCard({ param }: ParamCardProps) {
  const { Icon, details, key, unit, value, valueFormatter, statusGetter } =
    param;

  const t = useTranslations();

  return (
    <Card variant="outlined">
      <CardContent sx={{ position: "relative" }}>
        <Icon
          sx={{
            position: "absolute",
            right: 0,
            fontSize: 100,
            color:
              statusColor[statusGetter?.(value) ?? ParameterStatusEnum.normal],
            opacity: 0.3,
          }}
        />
        <Grid container spacing={1}>
          <Grid size={12}>
            <Typography variant="overline">{t(key)}</Typography>
          </Grid>
          <Grid container size={12} spacing={1}>
            <Grid>
              <Typography variant="h2">
                {valueFormatter ? valueFormatter(value) : String(value)}
              </Typography>
            </Grid>
            <Grid>
              <Stack>
                <Typography variant="h5">{unit}</Typography>
                <Typography variant="h5">{details}</Typography>
              </Stack>
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
