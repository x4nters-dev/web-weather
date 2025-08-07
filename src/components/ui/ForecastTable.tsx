import {
  Box,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useMemo } from "react";
import { ForecastEntryType } from "@/types/forecastEntry.type";
import { statusColor } from "@/constants/statusColors.const";
import { ParameterStatusEnum } from "@/enums/parameterStatus.enum";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { dailyParametersConfig } from "@/constants/dailyParametersConfig.const";
import { useTranslations } from "next-intl";

type ForecastTableProps = {
  items: ForecastEntryType<DailyParameterEnum>[];
};

export function ForecastTable({ items }: ForecastTableProps) {
  const t = useTranslations();

  const tableParameters = useMemo(
    () => Object.values(dailyParametersConfig).filter((p) => p.showInTable),
    []
  );

  return (
    <Grid size={12}>
      <TableContainer component={Paper} variant="outlined">
        <Box paddingLeft={2} paddingTop={2}>
          <Typography variant="overline">{t("forecast")}</Typography>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              {tableParameters.map((param) => (
                <TableCell key={param.key}>
                  <Typography variant="body2">
                    {t(param.key)} {param.unit ? `[${param.unit}]` : ""}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={String(item.id)}>
                {tableParameters.map((param) => (
                  <TableCell key={param.key}>
                    <Box display={"flex"} alignItems={"center"} gap={1}>
                      <param.Icon
                        sx={{
                          color:
                            statusColor[
                              param.statusGetter?.(item[param.key]) ??
                                ParameterStatusEnum.normal
                            ],
                          opacity: 0.5,
                        }}
                      />
                      <Typography variant="body2">
                        {param.valueFormatter?.(item[param.key]) ??
                          String(item[param.key])}
                      </Typography>
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Grid>
  );
}
