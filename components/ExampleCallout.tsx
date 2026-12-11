import type {ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';

export type ExampleCalloutTone = 'neutral' | 'info' | 'success' | 'warning';

export interface ExampleCalloutProps {
  /** Short heading shown at the top of the callout. */
  title: string;
  /** The message under the heading. */
  children: ReactNode;
  /** Background color that sets the callout's mood. */
  tone?: ExampleCalloutTone;
}

const cardVariant = {
  neutral: 'muted',
  info: 'blue',
  success: 'green',
  warning: 'yellow',
} as const;

/**
 * A titled note that stands out from the page. It is built only from Astryx
 * Core components, so it needs no styling setup in the app and follows the
 * app's theme.
 */
export function ExampleCallout({title, children, tone = 'neutral'}: ExampleCalloutProps) {
  return (
    <Card variant={cardVariant[tone]}>
      <VStack gap={1}>
        <Heading level={3}>{title}</Heading>
        <Text>{children}</Text>
      </VStack>
    </Card>
  );
}
