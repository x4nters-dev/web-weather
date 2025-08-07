import { useTranslations } from "next-intl";
import { UiPanel } from "./UiPanel";
import { Checkbox, FormControlLabel, Typography } from "@mui/material";

type UiParametersSwitchProps = {
  parameters: string[];
  activeParameters: string[];
  onParameterChecked: (parameter: string, checked: boolean) => void;
};

export function UiParametersSwitch(props: UiParametersSwitchProps) {
  const t = useTranslations();

  return (
    <UiPanel>
      <Typography variant="body1">{t("layers")}</Typography>
      {props.parameters.map((param) => (
        <FormControlLabel
          key={param}
          control={<Checkbox size="small" />}
          label={t(param)}
          checked={props.activeParameters.includes(param)}
          onChange={(_, checked) => props.onParameterChecked(param, checked)}
        />
      ))}
    </UiPanel>
  );
}
