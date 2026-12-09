export const LEVELS = [
  'Level 1', 'Level 2', 'Level 3', 'Level 4',
  'Level 5', 'Level 6', 'Level 7', 'Level 8',
] as const;

export type Level = typeof LEVELS[number];

/** border 付きバッジ（一覧・結果画面） */
export const LEVEL_COLORS: Record<string, string> = {
  'Level 1': 'bg-sky-100 text-sky-700 border-sky-200',
  'Level 2': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Level 3': 'bg-lime-100 text-lime-700 border-lime-200',
  'Level 4': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  'Level 5': 'bg-orange-100 text-orange-700 border-orange-200',
  'Level 6': 'bg-red-100 text-red-700 border-red-200',
  'Level 7': 'bg-purple-100 text-purple-700 border-purple-200',
  'Level 8': 'bg-stone-100 text-stone-700 border-stone-200',
  'Unknown': 'bg-stone-100 text-stone-500 border-stone-200',
};

/** border なしバッジ（チャットバブル内） */
export const LEVEL_BADGE: Record<string, string> = {
  'Level 1': 'bg-sky-100 text-sky-700',
  'Level 2': 'bg-emerald-100 text-emerald-700',
  'Level 3': 'bg-lime-100 text-lime-700',
  'Level 4': 'bg-yellow-100 text-yellow-700',
  'Level 5': 'bg-orange-100 text-orange-700',
  'Level 6': 'bg-red-100 text-red-700',
  'Level 7': 'bg-purple-100 text-purple-700',
  'Level 8': 'bg-stone-100 text-stone-700',
};
