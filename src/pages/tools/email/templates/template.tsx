import type { FC } from 'react';
import type { TemplateProps } from '../types';
import { MENASYP } from './MENASYP';
import INSATWithSignatureTemplate from './INSAT_with_signature_template';

export enum TemplatesNames {
  insat = 'insat',
  menasyp = 'menasyp',
}

const TemplateMap: { [key in TemplatesNames]: FC<TemplateProps> } = {
  insat: INSATWithSignatureTemplate,
  menasyp: MENASYP,
} as const;

export const Template = (props: TemplateProps & { template: TemplatesNames }) => {
  const SelectedTemplate = TemplateMap[props.template];
  return <SelectedTemplate {...props} />;
};
