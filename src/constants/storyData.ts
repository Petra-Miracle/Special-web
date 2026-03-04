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
    image: "https://images.unsplash.com/photo-1516589174184-c68d8e5368a2?auto=format&fit=crop&q=80&w=800",
    accent: "#D2B48C"
  },
  {
    id: 2,
    title: "Endless Adventures",
    description: "From quiet sunsets to spontaneous journeys, every second with you is a treasure I hold closer than breath.",
    date: "Chapter Two",
    label: "THE JOURNEY",
    icon: Compass,
    image: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800",
    accent: "#C5A059"
  },
  {
    id: 3,
    title: "Soulmate Connection",
    description: "A love that transcends the physical. A meeting of minds, a fusion of hearts, and a promise of forever.",
    date: "Chapter Three",
    label: "THE PROMISE",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1518199266791-5375a0225d31?auto=format&fit=crop&q=80&w=800",
    accent: "#4A3728"
  }
];
