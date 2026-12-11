/** @type {import('@astryxdesign/cli/authoring').ReferenceDoc} */
export default {
  type: 'generic',
  name: 'example-integration',
  title: 'Example integration',
  description:
    'What astryx-integration-example adds to an app (the ExampleCallout component, the example-welcome page template and the example-sunrise theme) and how to use each one.',
  keywords: ['example integration'],
  sections: [
    {
      id: 'what-it-adds',
      title: 'What it adds',
      content: [
        {
          type: 'prose',
          text: 'astryx-integration-example is a small, complete integration package. Install it with {@pm install astryx-integration-example} and the Astryx CLI finds everything in it with no config: the `ExampleCallout` component, the `example-welcome` page template, the `example-sunrise` theme and this doc.',
        },
      ],
    },
    {
      id: 'use-the-component',
      title: 'Use the component',
      content: [
        {
          type: 'prose',
          text: 'Read the component with {@command component ExampleCallout}, then import it from `astryx-integration-example/components/ExampleCallout`. It is built only from Astryx Core components, so it follows the app\'s theme.',
        },
        {
          type: 'code',
          lang: 'tsx',
          code: '<ExampleCallout title="Tip" tone="info">Press / to search from anywhere.</ExampleCallout>',
        },
      ],
    },
    {
      id: 'copy-the-template',
      title: 'Copy the template',
      content: [
        {
          type: 'prose',
          text: 'Copy the welcome page into the app with {@command template example-welcome src/app/welcome}. The copy is yours to edit; it keeps importing `ExampleCallout` from this package.',
        },
      ],
    },
    {
      id: 'apply-the-theme',
      title: 'Apply the theme',
      content: [
        {
          type: 'prose',
          text: 'Run {@command theme add example-sunrise --package astryx-integration-example}, then read {@link @astryxdesign/cli:generic:theme}: its last section shows how to apply and extend this theme.',
        },
      ],
    },
  ],
};
