import {
	AccessTimeOutlined, AcUnitTwoTone, BloodtypeTwoTone, CompressTwoTone, SpeedTwoTone,
	ThermostatTwoTone, UmbrellaOutlined, VisibilityTwoTone
} from "@mui/icons-material";
import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";
import { ParameterStatusEnum } from "@/enums/parameterStatus.enum";
import type { ParameterConfigType } from "@/types/parameterConfig.type";
import { dateFormat } from "@/utils/dateFormat.util";

export const hourlyParametersConfig: Record<
	'time' | HourlyParameterEnum,
	ParameterConfigType<HourlyParameterEnum>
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
	temperature_2m: {
		details: "",
		Icon: ThermostatTwoTone,
		key: HourlyParameterEnum.temperature_2m,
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
	relative_humidity_2m: {
		details: "",
		Icon: BloodtypeTwoTone,
		key: HourlyParameterEnum.relative_humidity_2m,
		wide: false,
		showInTable: false,
		statusGetter: (value) => {
			if (Number(value) === 0) return ParameterStatusEnum.min;
			if (Number(value) < 2) return ParameterStatusEnum.low;
			if (Number(value) < 10) return ParameterStatusEnum.normal;
			if (Number(value) < 30) return ParameterStatusEnum.high;
			return ParameterStatusEnum.max;
		},
		valueFormatter: value => Number(value).toFixed(0),
		unit: "%",
		value: 0,
	},
	rain: {
		details: "",
		Icon: UmbrellaOutlined,
		key: HourlyParameterEnum.rain,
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
	snow_depth: {
		details: "",
		Icon: AcUnitTwoTone,
		key: HourlyParameterEnum.snow_depth,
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
	surface_pressure: {
		details: "",
		Icon: CompressTwoTone,
		key: HourlyParameterEnum.surface_pressure,
		wide: false,
		showInTable: false,
		statusGetter: (value) => {
			if (Number(value) < 970) return ParameterStatusEnum.min;
			if (Number(value) < 990) return ParameterStatusEnum.low;
			if (Number(value) < 1030) return ParameterStatusEnum.normal;
			if (Number(value) < 1050) return ParameterStatusEnum.high;
			return ParameterStatusEnum.max;
		},
		valueFormatter: value => Number(value).toFixed(2),
		unit: "hPa",
		value: 0,
	},
	visibility: {
		details: "",
		Icon: VisibilityTwoTone,
		key: HourlyParameterEnum.visibility,
		wide: false,
		showInTable: false,
		statusGetter: (value) => {
			if (Number(value) < 200) return ParameterStatusEnum.min;
			if (Number(value) < 1000) return ParameterStatusEnum.low;
			if (Number(value) < 10000) return ParameterStatusEnum.normal;
			if (Number(value) < 20000) return ParameterStatusEnum.high;
			return ParameterStatusEnum.max;
		},
		valueFormatter: value => Number(value).toFixed(2),
		unit: "m",
		value: 0,
	},
	wind_speed_10m: {
		details: "",
		Icon: SpeedTwoTone,
		key: HourlyParameterEnum.wind_speed_10m,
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
	},
	soil_temperature_0cm: {
		details: "",
		Icon: ThermostatTwoTone,
		key: HourlyParameterEnum.soil_temperature_0cm,
		wide: false,
		showInTable: true,
		statusGetter: (value) => {
			if (Number(value) < -15) return ParameterStatusEnum.min;
			if (Number(value) < 0) return ParameterStatusEnum.low;
			if (Number(value) < 25) return ParameterStatusEnum.normal;
			if (Number(value) < 35) return ParameterStatusEnum.high;
			return ParameterStatusEnum.max;
		},
		valueFormatter: value => Number(value).toFixed(0),
		unit: "°C",
		value: 0,
	},
};