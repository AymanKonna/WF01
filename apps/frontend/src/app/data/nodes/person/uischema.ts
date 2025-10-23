import { PersonNodeSchema } from './schema';
import { generalInformation } from '../shared/general-information';
import { UISchema } from '@/features/json-form/types/uischema';
import { getScope } from '@/features/json-form/utils/get-scope';

const scope = getScope<PersonNodeSchema>;

export const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    ...(generalInformation ? [generalInformation] : []),
    {
      type: 'Accordion',
      label: 'Person Information',
      elements: [
        {
          type: 'HorizontalLayout',
          elements: [
            {
              type: 'Text',
              scope: scope('properties.firstName'),
              label: 'First Name',
              placeholder: 'Enter first name...',
            },
            {
              type: 'Text',
              scope: scope('properties.lastName'),
              label: 'Last Name',
              placeholder: 'Enter last name...',
            },
          ],
        },
        {
          type: 'Text',
          scope: scope('properties.email'),
          label: 'Email Address',
          placeholder: 'user@example.com',
        },
        {
          type: 'Text',
          scope: scope('properties.phone'),
          label: 'Phone Number',
          placeholder: '+1 (555) 123-4567',
        },
        {
          type: 'TextArea',
          scope: scope('properties.notes'),
          label: 'Notes',
          placeholder: 'Additional notes about this person...',
          minRows: 3,
        },
      ],
    },
  ],
};
