import { corridor } from '@/content/corridor';

export type RoomSlug = (typeof corridor.doorOrder)[number];

export interface Room {
  slug: RoomSlug;
  name: string;
  /** What shows through the open door, from the room palettes in DESIGN_SPEC section 3. */
  color: string;
  ink: string;
  /** Where the door sits on Tre's 1125 x 2436 artboard, in artboard pixels. */
  door: { x: number; y: number; width: number; height: number };
  /** The Story and Cinematography art is cut at the door's own edges instead of the artboard's. */
  artboard?: { width: number; height: number };
  /** Rounded doors need a rounded room behind them. */
  radius?: string;
  hint: string;
}

const LIGHT = '#fbf7ee';

const ROOMS: Record<RoomSlug, Omit<Room, 'slug'>> = {
  'web-developer': {
    name: 'Web Developer', color: '#016d53', ink: LIGHT,
    door: { x: 48, y: 83, width: 1028, height: 2269 },
    hint: 'Press the screen, or the space bar, to play. Press anywhere else to open the door.',
  },
  engineer: {
    name: 'Engineer', color: '#2c2e31', ink: LIGHT,
    door: { x: 50, y: 97.5, width: 1027, height: 2269 },
    hint: 'Press the door to open it.',
  },
  'industrial-designer': {
    name: 'Industrial Designer', color: '#153c6e', ink: LIGHT,
    door: { x: 49, y: 98, width: 1028, height: 2269 },
    hint: 'Press the door to open it.',
  },
  story: {
    name: 'Story of Me', color: '#c2602b', ink: LIGHT,
    door: { x: 0, y: 0, width: 1028, height: 2268 },
    artboard: { width: 1028, height: 2268 },
    radius: '50% 50% 0 0 / 22.66% 22.66% 0 0',
    hint: 'Press the door and the pencil writes, then turns like a key.',
  },
  'fashion-designer': {
    name: 'Fashion Designer', color: '#1d2f52', ink: LIGHT,
    door: { x: 49.8, y: 78.7, width: 1028, height: 2268 },
    hint: 'Hover or tap a mannequin. Press the zipper to open the door.',
  },
  'graphic-designer': {
    name: 'Graphic Designer', color: '#0000ff', ink: LIGHT,
    door: { x: 49, y: 79, width: 1028, height: 2267 },
    hint: 'Press the door to open it.',
  },
  photographer: {
    name: 'Photographer', color: '#6b4a16', ink: LIGHT,
    door: { x: 51, y: 132, width: 1028, height: 2269 },
    radius: '16.8% / 7.5%',
    hint: 'Press the shutter button to open the door.',
  },
  cinematography: {
    name: 'Cinematography', color: '#3e2c22', ink: LIGHT,
    door: { x: 0, y: 0, width: 1027.31, height: 2270.41 },
    artboard: { width: 1027.31, height: 2270.41 },
    hint: 'Press the sofa logo to turn the clips on and off. Press anywhere else to open the door.',
  },
};

export const rooms: Room[] = corridor.doorOrder.map((slug) => ({ slug, ...ROOMS[slug] }));

export const findRoom = (slug: string) => rooms.find((room) => room.slug === slug);
