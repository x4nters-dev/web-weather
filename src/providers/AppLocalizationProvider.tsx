"use client";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

type LocalizationProviderProps = {
	children: React.ReactNode;
};

export function AppLocalizationProvider({
	children,
}: LocalizationProviderProps) {
	return (
		<LocalizationProvider dateAdapter={AdapterDateFns}>
			{children}
		</LocalizationProvider>
	);
}
