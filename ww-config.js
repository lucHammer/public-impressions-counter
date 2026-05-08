export default {
  editor: {
    label: 'Public Impressions Counter',
    icon: 'hash'
  },
  options: {
    displayAllowedValues: ['block', 'flex']
  },
  properties: {
    startValue: {
      label: { en: 'Start value' },
      type: 'Number',
      bindable: true,
      defaultValue: 3519010,
      options: { min: 0, max: 999999999, step: 1 }
    },
    impressionsPerSecond: {
      label: { en: 'Impressions per second' },
      type: 'Number',
      bindable: true,
      defaultValue: 6.5,
      options: { min: 0, max: 1000, step: 0.1 }
    },
    minTickDelay: {
      label: { en: 'Minimum tick delay (ms)' },
      type: 'Number',
      bindable: true,
      defaultValue: 90,
      options: { min: 20, max: 2000, step: 10 }
    },
    maxTickDelay: {
      label: { en: 'Maximum tick delay (ms)' },
      type: 'Number',
      bindable: true,
      defaultValue: 230,
      options: { min: 20, max: 4000, step: 10 }
    },
    randomness: {
      label: { en: 'Randomness' },
      type: 'Number',
      bindable: true,
      defaultValue: 0.72,
      options: { min: 0, max: 1, step: 0.01 }
    },
    maxJump: {
      label: { en: 'Maximum jump' },
      type: 'Number',
      bindable: true,
      defaultValue: 4,
      options: { min: 1, max: 100, step: 1 }
    },
    animationDuration: {
      label: { en: 'Animation duration (ms)' },
      type: 'Number',
      bindable: true,
      defaultValue: 360,
      options: { min: 80, max: 2000, step: 10 }
    },
    locale: {
      label: { en: 'Locale' },
      type: 'Text',
      bindable: true,
      defaultValue: 'de-DE'
    },
    useGrouping: {
      label: { en: 'Use grouping separators' },
      type: 'Boolean',
      bindable: true,
      defaultValue: true
    },
    color: {
      label: { en: 'Text color' },
      type: 'Color',
      bindable: true,
      defaultValue: '#050505'
    },
    fontFamily: {
      label: { en: 'Font family' },
      type: 'Text',
      bindable: true,
      defaultValue: 'inherit'
    },
    fontSize: {
      label: { en: 'Font size' },
      type: 'Number',
      bindable: true,
      defaultValue: 44,
      options: { min: 12, max: 140, step: 1 }
    },
    fontWeight: {
      label: { en: 'Font weight' },
      type: 'Number',
      bindable: true,
      defaultValue: 800,
      options: { min: 100, max: 1000, step: 100 }
    },
    lineHeight: {
      label: { en: 'Line height' },
      type: 'Number',
      bindable: true,
      defaultValue: 1,
      options: { min: 0.8, max: 2, step: 0.01 }
    },
    letterSpacing: {
      label: { en: 'Letter spacing' },
      type: 'Number',
      bindable: true,
      defaultValue: 0,
      options: { min: -2, max: 12, step: 0.1 }
    },
    align: {
      label: { en: 'Text align' },
      type: 'TextSelect',
      bindable: true,
      defaultValue: 'left',
      options: {
        options: [
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' }
        ]
      }
    }
  }
};
