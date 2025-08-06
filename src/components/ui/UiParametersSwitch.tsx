import { Dispatch, SetStateAction } from "react";
import { UiPanel } from "./UiPanel";
import { FormControlLabel, Radio, Typography } from "@mui/material";

type UiParametersSwitchProps = {
  parameters: string[];
  activeParameter: string;
  setActiveParameter: Dispatch<SetStateAction<string>>;
};

export function UiParametersSwitch(props: UiParametersSwitchProps) {
  return (
    <UiPanel>
      <Typography variant="body1">layers</Typography>
      {props.parameters.map((param) => (
        <FormControlLabel
          key={param}
          control={<Radio size="small" />}
          label={param}
          checked={props.activeParameter === param}
          onChange={() => props.setActiveParameter(param)}
        />
      ))}
    </UiPanel>
  );
}
