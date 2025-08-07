"use client";

import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { navigationItems } from "@/constants/navigationItems.const";
import type { NavigationItemType } from "@/types/navigationItem.type";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useTranslations } from "next-intl";
import { CloudTwoTone } from "@mui/icons-material";

export default function Navigation() {
  const theme = useTheme();
  const pathName = usePathname();
  const router = useRouter();
  const { coords } = useGeolocation();
  const t = useTranslations();

  function isActive(item: NavigationItemType): boolean {
    return item.path === pathName;
  }

  return (
    <AppBar
      variant="outlined"
      color="transparent"
      sx={{ backdropFilter: "blur(20px)" }}
    >
      <Toolbar disableGutters>
        <Box paddingX={2}>
          <Box display={"flex"} alignItems={"center"} gap={1}>
            <CloudTwoTone />
            <Typography
              sx={{ display: { xs: "none", sm: "block" } }}
              variant="body1"
            >
              {t("appName")}
            </Typography>
          </Box>
          <Typography
            sx={{ display: { xs: "none", sm: "block" } }}
            variant="caption"
            color="primary"
          >
            {coords
              ? `${coords.longitude.toFixed(5)};${coords.latitude.toFixed(5)}`
              : "-"}
          </Typography>
        </Box>
        <Box
          display={"flex"}
          gap={2}
          position={"absolute"}
          left={"50%"}
          sx={{ transform: "translate(-50%)" }}
        >
          {navigationItems.map((i) => (
            <Button
              key={i.path}
              onClick={() => router.push(i.path)}
              sx={{
                color: isActive(i)
                  ? theme.palette.primary.main
                  : theme.palette.grey[600],
              }}
            >
              <Typography>{t(i.label)}</Typography>
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
