import { FC } from "react";
import { TemplateProps } from "../types";
import { INSATCollegue } from "./INSAT_Collegue";
import INSATWithSignatureTemplate from "./INSAT_with_signature_template";
import NRWTemplate from "./NRW_template";

export enum TemplatesNames {
  nrw = "nrw",
  insat = "insat",
  insat_collegue = "insat_collegue",
}

const TemplateMap: { [key in TemplatesNames]: FC<TemplateProps> } = {
  nrw: NRWTemplate,
  insat: INSATWithSignatureTemplate,
  insat_collegue: INSATCollegue,
} as const;

export const Template = (
  props: TemplateProps & { template: TemplatesNames }
) => {
  return TemplateMap[props.template](props);
};
