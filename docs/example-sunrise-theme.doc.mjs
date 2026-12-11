/** @type {import('@astryxdesign/cli/authoring').ReferenceDoc} */
export default {
  type: 'generic',
  name: 'example-sunrise-theme',
  extends: 'theme',
  title: 'Example Sunrise theme',
  description: 'Use the Example Sunrise theme from astryx-integration-example.',
  sections: [
    {
      id: 'use-the-example-sunrise-theme',
      title: 'Use the Example Sunrise theme',
      content: [
        {
          type: 'prose',
          text: 'Install astryx-integration-example, then run {@command theme add example-sunrise --package astryx-integration-example} and apply the theme from the generated app theme module. To change it, import `exampleSunriseTheme` from `astryx-integration-example/themes/example-sunrise` and pass it as `extends` to `defineTheme`.',
        },
      ],
    },
  ],
};
