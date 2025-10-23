import { PaletteItem } from '@workflow-builder/types/common';
import { defaultPropertiesData } from './default-properties-data';
import { PersonNodeSchema, schema } from './schema';
import { uischema } from './uischema';
import { NodeType } from '@workflow-builder/types/node-types';

export const person: PaletteItem<PersonNodeSchema> = {
  type: 'person',
  icon: 'User',
  label: 'node.person.label',
  description: 'node.person.description',
  templateType: NodeType.PersonNode,
  defaultPropertiesData,
  schema,
  uischema,
};
