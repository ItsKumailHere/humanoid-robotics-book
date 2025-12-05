module.exports = {
  root: true,
  extends: [
    '@docusaurus',
    'prettier',
  ],
  plugins: ['mdx'],
  // Specify the files to be linted and ignored
  overrides: [
    // Lint JS/JSX/TS/TSX files
    {
      files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
      // Docusaurus-specific linting
    },
    // Lint MD/MDX files
    {
      files: ['**/*.md', '**/*.mdx'],
      // MDX-specific linting rules can be added here
      rules: {
        'prettier/prettier': 'error',
      },
    },
  ],
  rules: {
    // Add custom rules here
    'prettier/prettier': 'error', // Ensure Prettier issues are caught as ESLint errors
    // Rules for checking required sections in MDX files
    'no-restricted-syntax': [
      'error',
      {
        selector: 'JSXElement:matches([openingElement.name.name="head"], [openingElement.name.name="ChapterTitle"], [openingElement.name.name="LearningObjectives"], [openingElement.name.name="Summary"], [openingElement.name.name="References"])',
        message: 'Missing required section in MDX file',
      },
    ],
  },
};