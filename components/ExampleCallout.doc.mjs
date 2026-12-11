/** @type {import('@astryxdesign/cli/authoring').ComponentDoc} */
export default {
  type: 'component',
  name: 'ExampleCallout',
  displayName: 'Example Callout',
  import: 'astryx-integration-example/components/ExampleCallout',
  keywords: ['callout box', 'highlighted note'],
  usage: {
    description:
      'A titled note that stands out from the page, such as a tip, a status or a warning. Use it for one short message that needs attention. Use a Banner for messages about the whole page or app.',
    bestPractices: [
      {guidance: true, description: 'Keep the title to a few words and the message to one or two sentences.'},
      {guidance: false, description: 'Stack several callouts in a row: the page loses its focus.'},
    ],
  },
  props: [
    {
      name: 'title',
      type: 'string',
      description: 'Short heading shown at the top of the callout.',
      required: true,
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The message under the heading.',
      required: true,
    },
    {
      name: 'tone',
      type: "'neutral' | 'info' | 'success' | 'warning'",
      description: 'Background color that sets the callout\'s mood.',
      default: "'neutral'",
    },
  ],
  examples: [
    {
      label: 'A tip',
      code: '<ExampleCallout title="Tip" tone="info">Press / to search from anywhere.</ExampleCallout>',
    },
    {
      label: 'Every tone',
      code: [
        "import {ExampleCallout} from 'astryx-integration-example/components/ExampleCallout';",
        "import {VStack} from '@astryxdesign/core/VStack';",
        '',
        'export default function Tones() {',
        '  return (',
        '    <VStack gap={3}>',
        '      <ExampleCallout title="Note">Neutral is the default tone.</ExampleCallout>',
        '      <ExampleCallout title="Heads up" tone="info">Info suits tips and hints.</ExampleCallout>',
        '      <ExampleCallout title="Saved" tone="success">Success confirms that something worked.</ExampleCallout>',
        '      <ExampleCallout title="Check this" tone="warning">Warning asks for a second look.</ExampleCallout>',
        '    </VStack>',
        '  );',
        '}',
      ].join('\n'),
    },
  ],
};
