import { TemplateProps } from "../types";
import INSATWithSignatureTemplate from "./INSAT_with_signature_template";
import NRWTemplate from "./NRW_template";

export enum TemplatesNames {
  nrw = "nrw",
  insat = "insat",
}

const TemplateMap: { [key in TemplatesNames]: React.FC<TemplateProps> } = {
  nrw: NRWTemplate,
  insat: INSATWithSignatureTemplate,
} as const;

export const Template = (
  props: TemplateProps & { template: TemplatesNames }
) => {
  return TemplateMap[props.template](props);
};
