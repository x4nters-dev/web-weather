"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const client = new QueryClient();

type AppQueryProviderProps = {
  children: React.ReactNode;
};

export function AppQueryProvider({ children }: AppQueryProviderProps) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
