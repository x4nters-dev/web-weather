import { dailyParameters } from "@/constants/dailyParameters.const";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { ForecastResponseType } from "@/types/forecastResponse.type";
import { mapForecastResponseToRows } from "@/utils/mapForecastToRows.util";
import { useMemo } from "react";

type UseMappedRowsProps = {
    response: ForecastResponseType<DailyParameterEnum> | undefined
}

export function useMappedRows({ response }: UseMappedRowsProps) {
    return useMemo(() => {
        if (!response) return [];

        return mapForecastResponseToRows<DailyParameterEnum>(
            response,
            dailyParameters
        );
    }, [response]);
}