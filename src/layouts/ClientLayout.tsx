import { Grid } from "@mui/material";
import Navigation from "@/components/containers/Navigation";

type ClientLayoutProps = {
  children: React.ReactNode;
};

export function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <>
      <Navigation />
      <Grid
        size={10}
        container
        direction={"column"}
        paddingTop={{ xs: 6.5, sm: 8.5 }}
        margin={"auto"}
        maxWidth={900}
      >
        {children}
      </Grid>
    </>
  );
}
