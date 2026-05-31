import phasesData from '../../data/phases.json';
import teamData from '../../data/team.json';
import costingData from '../../data/costing.json';

export type PhaseStatus = 'completed' | 'in_progress' | 'upcoming';

export interface Phase {
  id: string;
  title: string;
  status: PhaseStatus;
  order: number;
  summary: string;
}

export interface TeamMember {
  role: string;
  name: string;
  location: string;
}

export const phases = (phasesData as Phase[]).sort((a, b) => a.order - b.order);
export const team = teamData as TeamMember[];
export const costing = costingData;

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
  });
}

export function statusLabel(status: PhaseStatus): string {
  const labels: Record<PhaseStatus, string> = {
    completed: 'Completed',
    in_progress: 'In Progress',
    upcoming: 'Upcoming',
  };
  return labels[status];
}

export function phaseShortLabel(title: string): string {
  const shorts: Record<string, string> = {
    measurement: 'Meas',
    excavation: 'Exc',
    foundation: 'Found',
    plinth: 'Plinth',
    walls: 'Walls',
    roof: 'Roof',
    plaster: 'Plaster',
    landscaping: 'Land',
  };
  return shorts[title] ?? title.slice(0, 6);
}

export const site = {
  name: 'The Lion-Roar of Advait',
  tagline: 'Building in Harmony with Mother Earth',
  location: 'Gorhe Khurd, Pune, Maharashtra, India',
  timeline: '2025 – 2026',
  description:
    'An earth-conscious home under construction in Gorhe Khurd, Pune — documenting traditional mud, soil & lime building methods openly.',
  url: 'https://doublefree.in',
  license: 'CC-BY-NC-SA-4.0',
};

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/progress/', label: 'Progress' },
  { href: '/updates/', label: 'Updates' },
  { href: '/learn/', label: 'Learn' },
  { href: '/open/', label: 'Open Data' },
  { href: '/about/', label: 'About' },
];
