"use client";

import { ThemeProvider } from "@emotion/react";
import theme from "@/theme";

type AppThemeProviderProps = {
	children: React.ReactNode;
};

export function AppThemeProvider({ children }: AppThemeProviderProps) {
	return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
