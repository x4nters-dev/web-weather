import { NextIntlClientProvider } from "next-intl";

type AppLocaleProviderProps = {
  children: React.ReactNode;
};

export async function AppLocaleProvider({ children }: AppLocaleProviderProps) {
  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
}
