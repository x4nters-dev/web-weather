import type { ParameterStatusEnum } from "@/enums/parameterStatus.enum";

export const statusColor: Record<ParameterStatusEnum, string> = {
	high: "red",
	low: "green",
	max: "brown",
	min: "blue",
	normal: "gray",
};
