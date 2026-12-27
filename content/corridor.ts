// The words and the door order on the wall. This is a stand-in for the Site Settings
// that will live in Sanity (DESIGN_SPEC section 7), kept in the same shape.
export const corridor = {
  title: 'The Mardel Corridor',
  description: 'Tre’s portfolio: a wall of doors, each a different side of one artist.',
  greeting: {
    headline: 'Hey, I’m Tre.',
    before: 'I make jeans, jewelry, lights, websites, whatever the idea needs. Every door is a different way I tell the ',
    accent: 'same story',
    after: '. Go ahead, pick one.',
  },
  doorOrder: [
    'web-developer',
    'engineer',
    'industrial-designer',
    'story',
    'fashion-designer',
    'graphic-designer',
    'photographer',
    'cinematography',
  ],
} as const;
