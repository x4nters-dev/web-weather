"use client";

import { createContext, useState } from "react";
import type { LocationType } from "@/types/location.type";

type SettingsStoreType = {
	activeLocation: LocationType | null;
	setActiveLocation: (activeLocation: LocationType | null) => void;
	activeDate: Date;
	setActiveDate: (activeDate: Date) => void;
};

export const SettingsStore = createContext<SettingsStoreType>({
	activeLocation: null,
	setActiveLocation: () => {},
	activeDate: new Date(),
	setActiveDate: () => {},
});

type SettingsStoreProviderProps = {
	children: React.ReactNode;
};

export default function SettingsStoreProvider({
	children,
}: SettingsStoreProviderProps) {
	const [activeLocation, setActiveLocation] = useState<LocationType | null>(
		null,
	);
	const [activeDate, setActiveDate] = useState<Date>(new Date());

	return (
		<SettingsStore.Provider
			value={{
				activeDate,
				activeLocation,
				setActiveDate,
				setActiveLocation,
			}}
		>
			{children}
		</SettingsStore.Provider>
	);
}
