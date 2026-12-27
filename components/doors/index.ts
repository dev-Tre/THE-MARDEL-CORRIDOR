import type { ComponentType } from 'react';
import type { RoomSlug } from '@/lib/rooms';
import { Cinematography } from './Cinematography';
import { Engineer } from './Engineer';
import { FashionDesigner } from './FashionDesigner';
import { GraphicDesigner } from './GraphicDesigner';
import { IndustrialDesigner } from './IndustrialDesigner';
import { Photographer } from './Photographer';
import { Story } from './Story';
import { WebDeveloper } from './WebDeveloper';
import { mountCinematography } from './cinematography.motion';
import { mountEngineer } from './engineer.motion';
import { mountFashionDesigner } from './fashion-designer.motion';
import type { MountDoor } from './motion';
import { mountPhotographer } from './photographer.motion';
import { mountStory } from './story.motion';
import { mountWebDeveloper } from './web-developer.motion';

export const FACES: Record<RoomSlug, { Face: ComponentType; mount?: MountDoor }> = {
  'web-developer': { Face: WebDeveloper, mount: mountWebDeveloper },
  engineer: { Face: Engineer, mount: mountEngineer },
  'industrial-designer': { Face: IndustrialDesigner },
  story: { Face: Story, mount: mountStory },
  'fashion-designer': { Face: FashionDesigner, mount: mountFashionDesigner },
  'graphic-designer': { Face: GraphicDesigner },
  photographer: { Face: Photographer, mount: mountPhotographer },
  cinematography: { Face: Cinematography, mount: mountCinematography },
};
