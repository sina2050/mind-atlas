import {
  BookOpen,
  Box,
  Compass,
  Heart,
  Layers,
  LayoutGrid,
  Leaf,
  Lightbulb,
  type LucideIcon,
  Music,
  Orbit,
  PersonStanding,
  Scale,
  Sigma,
  Split,
  User,
  Users,
  Wrench,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  box: Box,
  compass: Compass,
  heart: Heart,
  layers: Layers,
  "layout-grid": LayoutGrid,
  leaf: Leaf,
  music: Music,
  orbit: Orbit,
  "person-standing": PersonStanding,
  scale: Scale,
  sigma: Sigma,
  sparkle: Lightbulb,
  split: Split,
  user: User,
  users: Users,
  wrench: Wrench,
};

export function ContentIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? Compass;
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}
