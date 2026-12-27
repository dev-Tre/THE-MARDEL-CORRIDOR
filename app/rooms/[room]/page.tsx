import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock } from '@/components/global/Clock';
import { findRoom, rooms } from '@/lib/rooms';

type Props = { params: Promise<{ room: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => rooms.map(({ slug }) => ({ room: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findRoom((await params).room)?.name };
}

/** Holds each room's place until its own milestone. */
export default async function RoomPage({ params }: Props) {
  const room = findRoom((await params).room);
  if (!room) notFound();

  return (
    <main className="flex min-h-svh flex-col justify-between p-5" style={{ background: room.color, color: room.ink }}>
      <header className="flex items-center justify-between">
        <Link href={`/#${room.slug}`} className="text-xs font-semibold uppercase tracking-[.06em] outline-current">Back to the corridor</Link>
        <Clock />
      </header>
      <div>
        <h1 className="text-[clamp(44px,8.4vw,120px)] font-bold leading-[.9] tracking-[-.03em]">{room.name}</h1>
        <p className="pixel mt-5 text-base">In progress</p>
      </div>
    </main>
  );
}
