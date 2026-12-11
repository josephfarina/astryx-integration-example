import {defineTheme} from '@astryxdesign/core/theme';
import {palette} from './tokens/sunrise.palette';

const {light, dark} = palette.sunrise;

/**
 * Example Sunrise: Astryx's default look with a warm orange accent.
 *
 * Every token takes a [light, dark] pair. The shades come from the palette
 * in ./tokens, generated from one seed color by `astryx theme palette generate`.
 */
export const exampleSunriseTheme = defineTheme({
  name: 'example-sunrise',
  tokens: {
    '--color-accent': [light['45'], dark['70']],
    '--color-on-accent': ['#ffffff', '#1a0600'],
  },
});
