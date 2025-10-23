import useStore from '@/store/store';

import { memo, useMemo } from 'react';
import { NodeProps, Node } from '@xyflow/react';
import { NodeData } from '@workflow-builder/types/node-data';
import { WorkflowNodeTemplate } from './workflow-node-template/workflow-node-template';
import { NodeAsPortWrapper } from '@synergycodes/axiom';
import { getHandlePosition } from '../handles/get-handle-position';
import { PersonNodeSchema } from '../../../data/nodes/person/schema';
import { NodeDataProperties } from '../../json-form/types/default-properties';

type Props = NodeProps<Node<NodeData<NodeDataProperties<PersonNodeSchema>>>>;

export const PersonNodeContainer = memo(({ id, data, selected }: Props) => {
  const { icon, properties } = data;

  const layoutDirection = useStore((store) => store.layoutDirection);
  const handleTargetPosition = getHandlePosition({ direction: layoutDirection, handleType: 'target' });
  const connectionBeingDragged = useStore((store) => store.connectionBeingDragged);

  const displayLabel = useMemo(() => {
    const firstName = (properties as any).firstName || '';
    const lastName = (properties as any).lastName || '';
    const fullName = [firstName, lastName].filter(Boolean).join(' ').trim();
    return fullName || 'Person';
  }, [properties]);

  const description = (properties as any).description || '';

  return (
    <NodeAsPortWrapper isConnecting={!!connectionBeingDragged} targetPortPosition={handleTargetPosition}>
      <WorkflowNodeTemplate
        id={id}
        selected={selected}
        layoutDirection={layoutDirection}
        data={data}
        label={displayLabel}
        description={description}
        icon={icon}
      />
    </NodeAsPortWrapper>
  );
});
