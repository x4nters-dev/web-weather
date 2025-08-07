import { UiPanel } from "./UiPanel";
import { Checkbox, FormControlLabel, Typography } from "@mui/material";

type UiParametersSwitchProps = {
  parameters: string[];
  activeParameters: string[];
  onParameterChecked: (parameter: string, checked: boolean) => void;
};

export function UiParametersSwitch(props: UiParametersSwitchProps) {
  return (
    <UiPanel>
      <Typography variant="body1">layers</Typography>
      {props.parameters.map((param) => (
        <FormControlLabel
          key={param}
          control={<Checkbox size="small" />}
          label={param}
          checked={props.activeParameters.includes(param)}
          onChange={(_, checked) => props.onParameterChecked(param, checked)}
        />
      ))}
    </UiPanel>
  );
}
