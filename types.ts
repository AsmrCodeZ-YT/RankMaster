export interface Tier {
  id: string;
  label: string;
  color: string; // Tailwind bg class prefix (e.g., 'bg-red-400')
}

export interface TierItem {
  id: string;
  imageUrl: string;
  tierId: string | null; // null means it's in the pool (unranked)
}

export type ViewMode = 'normal' | 'random';

// Helper to generate default tiers
export const getDefaultTiers = (): Tier[] => [
  { id: 'tier-0', label: 'S', color: 'bg-red-400' },
  { id: 'tier-1', label: 'A', color: 'bg-orange-400' },
  { id: 'tier-2', label: 'B', color: 'bg-yellow-400' },
  { id: 'tier-3', label: 'C', color: 'bg-green-300' },
  { id: 'tier-4', label: 'D', color: 'bg-green-400' },
];

export const AVAILABLE_COLORS = [
  'bg-red-400',
  'bg-orange-400',
  'bg-yellow-400',
  'bg-green-400',
  'bg-green-300',
  'bg-teal-300',
  'bg-blue-300',
  'bg-blue-400',
  'bg-indigo-400',
  'bg-purple-400',
  'bg-pink-400',
  'bg-gray-400',
  'bg-gray-800'
];
