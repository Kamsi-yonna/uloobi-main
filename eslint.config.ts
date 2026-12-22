import antfu from '@antfu/eslint-config'
import preferArrowFn from 'eslint-plugin-prefer-arrow-functions'
import tailwindcss from 'eslint-plugin-tailwindcss'

export default antfu({
  vue: true,
  typescript: true,
  stylistic: true,

  ignores: ['.github', 'public', '**/*.md'],

  plugins: {
    'prefer-arrow-functions': preferArrowFn,
    'tailwindcss': tailwindcss
  },

  settings: {
    tailwindcss: {
      cssConfigPath: './app/assets/css/tailwind/main.css'
    }
  },

  rules: {
    'style/quotes': [
      'error',
      'single',
      { avoidEscape: true }
    ],
    'prefer-template': 'off',
    'style/comma-dangle': 'off',

    // vue
    'vue/attribute-hyphenation': 'off',
    'vue/v-on-event-hyphenation': 'off',
    'vue/attributes-order': [
      'error',
      { alphabetical: true }
    ],
    'vue/block-order': [
      'error',
      {
        order: [
          ['template', 'script'],
          'style'
        ]
      }
    ],

    // antfu
    'antfu/top-level-function': 'off',

    // tailwindcss
    'tailwindcss/classnames-order': 'error',

    // prefer arrow function
    'prefer-arrow-functions/prefer-arrow-functions': [
      'error',
      {
        classPropertiesAllowed: true,
        disallowPrototype: true,
        returnStyle: 'implicit',
        singleReturnOnly: false
      }
    ]
  }
})
