// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Chapters',
      items: [
        // User Story 1 - Student Learning
        'chapters/foundations',
        'chapters/kinematics',
        'chapters/dynamics',
        'chapters/actuators',
        'chapters/sensors',
        // User Story 2 - Educator Use
        'chapters/control-systems',
        'chapters/motion-planning',
        'chapters/locomotion',
        'chapters/perception',
        'chapters/manipulation',
        // User Story 3 - Content Creator
        'chapters/simulation',
        'chapters/safety',
        'chapters/ai-integration',
      ],
    },
    'glossary',
    'bibliography',
  ],
};

export default sidebars;