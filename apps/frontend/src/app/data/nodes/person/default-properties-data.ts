import { NodeDataProperties } from '@/features/json-form/types/default-properties';
import { PersonNodeSchema } from './schema';

export const defaultPropertiesData: NodeDataProperties<PersonNodeSchema> = {
  label: 'node.person.label',
  description: 'node.person.description',
  status: 'active',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: '',
};
