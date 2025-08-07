import { Box, useTheme } from "@mui/material";

type UiPanelProps = {
  children: React.ReactNode;
};

export function UiPanel(props: UiPanelProps) {
  const theme = useTheme();

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      sx={{
        backgroundColor: "transparent",
        backdropFilter: "blur(20px)",
        border: "1px solid",
        borderColor: theme.palette.grey[300],
        borderRadius: 1,
        paddingY: 1,
        paddingX: 2,
      }}
    >
      {props.children}
    </Box>
  );
}
