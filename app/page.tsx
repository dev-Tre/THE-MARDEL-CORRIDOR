import { preload } from 'react-dom';
import { Corridor } from '@/components/corridor/Corridor';

export default function Home() {
  // The first door a visitor sees goes ahead of the other seven.
  preload('/doors/story/door.webp', { as: 'image', fetchPriority: 'high' });
  return <Corridor />;
}
