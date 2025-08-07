import type { ParameterStatusEnum } from "@/enums/parameterStatus.enum";

export const statusColor: Record<ParameterStatusEnum, string> = {
	min: "#2196F3",
	low: "#4CAF50",
	normal: "#9E9E9E",
	high: "#F44336",
	max: "#795548",
};
