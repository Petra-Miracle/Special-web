import { Star, Compass, Heart } from 'lucide-react';
import type { ComponentType } from 'react';

export interface StoryChapter {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: ComponentType<{ className?: string; size?: number }>;
  image: string;
  accent: string;
  label: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 1,
    title: "The First Glimpse",
    description: "That magical moment when the world seemed to stop and only your smile remained in focus. A day etched in eternity.",
    date: "Chapter One",
    label: "THE BEGINNING",
    icon: Star,
    image: "/img/Chapter%201.jpeg",
    accent: "#D2B48C"
  },
  {
    id: 2,
    title: "Endless Adventures",
    description: "From quiet sunsets to spontaneous journeys, every second with you is a treasure I hold closer than breath.",
    date: "Chapter Two",
    label: "THE JOURNEY",
    icon: Compass,
    image: "/img/Chapter%202.jpeg",
    accent: "#C5A059"
  },
  {
    id: 3,
    title: "Soulmate Connection",
    description: "A love that transcends the physical. A meeting of minds, a fusion of hearts, and a promise of forever.",
    date: "Chapter Three",
    label: "THE PROMISE",
    icon: Heart,
    image: "/img/Chapter%203.jpeg",
    accent: "#4A3728"
  }
];
