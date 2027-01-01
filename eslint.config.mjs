import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'dist/**/*',
      'node_modules/**/*',
      'js/**/*',
      'data/**/*',
      'tests/**/*',
      'server.js',
      'sw.js',
      'eslint.config.mjs'
    ]
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
