import { createTheme } from '@mantine/core'

import components from './overrides'

export const theme = createTheme({
    components,
    cursorType: 'pointer',
    fontFamily:
        '-apple-system, BlinkMacSystemFont, Segoe UI, Twemoji Country Flags, sans-serif',
    fontFamilyMonospace: 'ui-monospace, SFMono-Regular, Consolas, monospace',
    breakpoints: {
        xs: '25em',
        sm: '30em',
        md: '48em',
        lg: '64em',
        xl: '80em',
        '2xl': '96em',
        '3xl': '120em',
        '4xl': '160em'
    },
    scale: 1,
    fontSmoothing: true,
    white: '#f2efe8',
    black: '#24292f',
    colors: {
        dark: [
            '#eeece6',
            '#ccc9c1',
            '#a6a39c',
            '#89857e',
            '#56534e',
            '#383530',
            '#25231f',
            '#1b1a18',
            '#100f0e',
            '#0a0908'
        ],

        cyan: [
            '#e4f5eb',
            '#c7e9d8',
            '#9fd8bb',
            '#79c9a2',
            '#58b789',
            '#399d70',
            '#29835b',
            '#1f6949',
            '#124d36',
            '#103b2c'
        ],

        blue: [
            '#ddf4ff',
            '#b6e3ff',
            '#80ccff',
            '#54aeff',
            '#218bff',
            '#0969da',
            '#0550ae',
            '#033d8b',
            '#0a3069',
            '#002155'
        ],
        green: [
            '#dafbe1',
            '#aceebb',
            '#6fdd8b',
            '#4ac26b',
            '#2da44e',
            '#1a7f37',
            '#116329',
            '#044f1e',
            '#003d16',
            '#002d11'
        ],
        yellow: [
            '#fff8c5',
            '#fae17d',
            '#eac54f',
            '#d4a72c',
            '#bf8700',
            '#9a6700',
            '#7d4e00',
            '#633c01',
            '#4d2d00',
            '#3b2300'
        ],
        orange: [
            '#fff1e5',
            '#ffd8b5',
            '#ffb77c',
            '#fb8f44',
            '#e16f24',
            '#bc4c00',
            '#953800',
            '#762c00',
            '#5c2200',
            '#471700'
        ]
    },
    primaryShade: 8,
    primaryColor: 'cyan',
    autoContrast: true,
    luminanceThreshold: 0.3,
    headings: {
        fontWeight: '600'
    },
    defaultRadius: 'md'
})
