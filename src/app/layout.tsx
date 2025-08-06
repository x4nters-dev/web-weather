import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Roboto } from "next/font/google";
import { ClientLayout } from "@/layouts/ClientLayout";
import { AppLocalizationProvider } from "@/providers/AppLocalizationProvider";
import SettingsStoreProvider from "@/stores/settings.store";
import { AppQueryProvider } from "@/providers/AppQueryProvider";
import { AppThemeProvider } from "@/providers/AppThemeProvider";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Create Next App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <AppRouterCacheProvider>
          <AppThemeProvider>
            <AppLocalizationProvider>
              <SettingsStoreProvider>
                <AppQueryProvider>
                  <ClientLayout>{children}</ClientLayout>
                </AppQueryProvider>
              </SettingsStoreProvider>
            </AppLocalizationProvider>
          </AppThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
