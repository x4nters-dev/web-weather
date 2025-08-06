import { DailyParameterEnum } from "@/enums/dailyParameter.enum";
import { ParameterStatusEnum } from "@/enums/parameterStatus.enum";
import { ParameterConfigType } from "@/types/parameterConfig.type";
import { dateFormat } from "@/utils/dateFormat.util";
import { AccessTimeOutlined, AcUnitTwoTone, SpeedTwoTone, ThermostatTwoTone, UmbrellaOutlined } from "@mui/icons-material";

export const dailyParametersConfig: Record<
    'time' | DailyParameterEnum,
    ParameterConfigType<DailyParameterEnum>
> = {
    time: {
        details: '',
        Icon: AccessTimeOutlined,
        showInTable: true,
        key: 'time',
        unit: '',
        wide: true,
        value: new Date(),
        valueFormatter: value => dateFormat(value as Date)
    },
    temperature_2m_max: {
        details: "",
        Icon: ThermostatTwoTone,
        key: DailyParameterEnum.temperature_2m_max,
        wide: false,
        showInTable: true,
        statusGetter: (value) => {
            if (Number(value) < 0) return ParameterStatusEnum.min;
            if (Number(value) < 15) return ParameterStatusEnum.low;
            if (Number(value) <= 30) return ParameterStatusEnum.normal;
            if (Number(value) <= 40) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(0),
        unit: "°C",
        value: 0,
    },
    temperature_2m_min: {
        details: "",
        Icon: ThermostatTwoTone,
        key: DailyParameterEnum.temperature_2m_min,
        wide: false,
        showInTable: true,
        statusGetter: (value) => {
            if (Number(value) < 0) return ParameterStatusEnum.min;
            if (Number(value) < 15) return ParameterStatusEnum.low;
            if (Number(value) <= 30) return ParameterStatusEnum.normal;
            if (Number(value) <= 40) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(0),
        unit: "°C",
        value: 0,
    },
    rain_sum: {
        details: "",
        Icon: UmbrellaOutlined,
        key: DailyParameterEnum.rain_sum,
        wide: false,
        showInTable: false,
        statusGetter: (value) => {
            if (Number(value) === 0) return ParameterStatusEnum.min;
            if (Number(value) < 5) return ParameterStatusEnum.low;
            if (Number(value) < 30) return ParameterStatusEnum.normal;
            if (Number(value) < 100) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(0),
        unit: "mm",
        value: 0,
    },
    snowfall_sum: {
        details: "",
        Icon: AcUnitTwoTone,
        key: DailyParameterEnum.snowfall_sum,
        wide: false,
        showInTable: false,
        statusGetter: (value) => {
            if (Number(value) < 0) return ParameterStatusEnum.min;
            if (Number(value) < 5) return ParameterStatusEnum.low;
            if (Number(value) < 20) return ParameterStatusEnum.normal;
            if (Number(value) < 30) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(0),
        unit: "cm",
        value: 0,
    },
    precipitation_sum: {
        details: "",
        Icon: UmbrellaOutlined,
        key: DailyParameterEnum.precipitation_sum,
        wide: false,
        showInTable: false,
        statusGetter: (value) => {
            if (Number(value) === 0) return ParameterStatusEnum.min;
            if (Number(value) < 5) return ParameterStatusEnum.low;
            if (Number(value) < 30) return ParameterStatusEnum.normal;
            if (Number(value) < 100) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(0),
        unit: "mm",
        value: 0,
    },
    precipitation_hours: {
        details: "",
        Icon: UmbrellaOutlined,
        key: DailyParameterEnum.precipitation_hours,
        wide: false,
        showInTable: false,
        statusGetter: (value) => {
            if (Number(value) === 1) return ParameterStatusEnum.min;
            if (Number(value) < 10) return ParameterStatusEnum.low;
            if (Number(value) < 15) return ParameterStatusEnum.normal;
            if (Number(value) < 20) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(0),
        unit: "",
        value: 0,
    },
    wind_speed_10m_max: {
        details: "",
        Icon: SpeedTwoTone,
        key: DailyParameterEnum.wind_speed_10m_max,
        wide: false,
        showInTable: false,
        statusGetter: (value) => {
            if (Number(value) < 1) return ParameterStatusEnum.min;
            if (Number(value) < 5) return ParameterStatusEnum.low;
            if (Number(value) < 15) return ParameterStatusEnum.normal;
            if (Number(value) < 30) return ParameterStatusEnum.high;
            return ParameterStatusEnum.max;
        },
        valueFormatter: value => Number(value).toFixed(2),
        unit: "km/h",
        value: 0,
    }
}