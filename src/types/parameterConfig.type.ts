import type {
	OverridableComponent,
	OverridableTypeMap,
} from "@mui/material/OverridableComponent";
import type { ParameterStatusEnum } from "@/enums/parameterStatus.enum";
import type { PrimitiveValueType } from "./primitiveValue.type";
import { HourlyParameterEnum } from "@/enums/hourlyParameter.enum";
import { DailyParameterEnum } from "@/enums/dailyParameter.enum";

export type ParameterConfigType<
	T extends HourlyParameterEnum | DailyParameterEnum,
	V extends PrimitiveValueType = PrimitiveValueType,
> = {
	key: 'time' | T;
	value: V;
	unit: string;
	details: string;
	Icon: OverridableComponent<OverridableTypeMap>;
	statusGetter?: (value: V) => ParameterStatusEnum;
	valueFormatter?: (value: V) => string;
	showInTable: boolean;
	wide: boolean;
};
