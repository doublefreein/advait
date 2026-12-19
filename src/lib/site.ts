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
  website?: string;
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
    completed: 'Complete',
    in_progress: 'Under way',
    upcoming: 'To come',
  };
  return labels[status];
}

/**
 * One color per construction phase — shared by the phase tracker and the
 * journal timeline so a dot's color always identifies the same phase in
 * both places. Validated as a categorical palette (CVD-safe, contrast,
 * chroma) against the site's cream background; do not add a 9th hue for
 * phase ids outside this list (e.g. pre-construction "introduction" posts)
 * — those fall back to a neutral, non-identity color instead.
 */
const phaseColors: Record<string, string> = {
  measurement: '#3A6BA8',
  excavation: '#B85C38',
  foundation: '#0F8F7A',
  plinth: '#B8862E',
  walls: '#93475F',
  roof: '#7C9124',
  plaster: '#7A3F9E',
  landscaping: '#B33A28',
};

export function phaseColor(phaseId: string): string {
  return phaseColors[phaseId] ?? 'var(--color-text-light)';
}

export const site = {
  name: 'The Lion-Roar of Advait',
  // Homepage <title>: the brand alone carries no search terms.
  seoTitle: 'The Lion-Roar of Advait — Mud, Soil, Lime & Stone Home in Pune',
  tagline: 'Building in Harmony with Mother Earth',
  location: 'Gorhe Khurd, Pune, Maharashtra, India',
  timeline: '2025 – 2026',
  // Compact variants for narrow (mobile) home hero.
  locationShort: 'Gorhe Khurd, Pune',
  timelineShort: '2025–26',
  description:
    'An earth-conscious home under construction in Gorhe Khurd, Pune, built with mud, soil, lime and stone — documenting traditional building methods openly.',
  url: 'https://doublefree.in',
  license: 'CC-BY-NC-SA-4.0',
};

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/progress/', label: 'Progress' },
  { href: '/updates/', label: 'Journal' },
  { href: '/open/', label: 'Open Data' },
  { href: '/about/', label: 'About' },
];
