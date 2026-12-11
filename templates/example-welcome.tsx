import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {ExampleCallout} from 'astryx-integration-example/components/ExampleCallout';

const steps = [
  {title: 'Create your profile', detail: 'Add a name and a photo so your team knows who you are.'},
  {title: 'Invite your team', detail: 'Send invites by email. People join with one click.'},
  {title: 'Start your first project', detail: 'Pick a starting point, or begin from a blank page.'},
];

function Step({index, title, detail}: {index: number; title: string; detail: string}) {
  return (
    <VStack gap={0.5}>
      <Text type="label">
        {index}. {title}
      </Text>
      <Text color="secondary">{detail}</Text>
    </VStack>
  );
}

export default function ExampleWelcome() {
  return (
    <VStack gap={6} padding={6} maxWidth={720}>
      <VStack gap={2}>
        <Heading level={1}>Welcome aboard</Heading>
        <Text color="secondary">Three short steps and you are ready to go.</Text>
      </VStack>
      <ExampleCallout title="Takes about two minutes" tone="info">
        You can skip any step and come back to it from Settings.
      </ExampleCallout>
      <VStack gap={4}>
        {steps.map((step, i) => (
          <Step key={step.title} index={i + 1} {...step} />
        ))}
      </VStack>
      <HStack gap={2}>
        <Button label="Get started" variant="primary" href="/profile" />
        <Button label="Skip for now" variant="ghost" href="/" />
      </HStack>
    </VStack>
  );
}
