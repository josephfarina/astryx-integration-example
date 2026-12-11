import {VStack} from '@astryxdesign/core/VStack';
import {ExampleCallout} from 'astryx-integration-example/components/ExampleCallout';

export default function ExampleCalloutShowcase() {
  return (
    <VStack gap={3} padding={4}>
      <ExampleCallout title="Note">Neutral is the default tone.</ExampleCallout>
      <ExampleCallout title="Heads up" tone="info">
        Info suits tips and hints.
      </ExampleCallout>
      <ExampleCallout title="Saved" tone="success">
        Success confirms that something worked.
      </ExampleCallout>
      <ExampleCallout title="Check this" tone="warning">
        Warning asks for a second look.
      </ExampleCallout>
    </VStack>
  );
}
