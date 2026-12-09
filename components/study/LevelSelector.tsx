import { LEVELS } from '@/lib/constants';

type Variant = 'emerald' | 'violet' | 'amber';

const ACTIVE: Record<Variant, string> = {
  emerald: 'from-emerald-500 to-teal-600 shadow-emerald-300/40',
  violet:  'from-indigo-600 to-blue-800 shadow-indigo-300/40',
  amber:   'from-amber-600 to-orange-700 shadow-amber-300/40',
};
const LINK: Record<Variant, string> = {
  emerald: 'text-emerald-600 hover:text-emerald-600',
  violet:  'text-indigo-600  hover:text-indigo-600',
  amber:   'text-amber-700   hover:text-amber-700',
};

interface Props {
  selectedLevels: string[];
  onChange: (levels: string[]) => void;
  variant?: Variant;
}

export default function LevelSelector({ selectedLevels, onChange, variant = 'emerald' }: Props) {
  const allSelected = selectedLevels.length === LEVELS.length;

  const toggle = (lv: string) =>
    onChange(selectedLevels.includes(lv)
      ? selectedLevels.filter(l => l !== lv)
      : [...selectedLevels, lv]);

  return (
    <div className="bg-[#fffbf3]/75 backdrop-blur-xl border border-stone-200 rounded-3xl p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">レベルを選択</p>
        <button
          onClick={() => onChange(allSelected ? [] : [...LEVELS])}
          className={`text-xs font-bold transition-colors ${LINK[variant]}`}
        >
          {allSelected ? '全解除' : '全選択'}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {LEVELS.map(lv => {
          const active = selectedLevels.includes(lv);
          return (
            <button
              key={lv}
              onClick={() => toggle(lv)}
              className={`py-3 rounded-xl font-bold text-sm transition-all border ${
                active
                  ? `bg-gradient-to-br ${ACTIVE[variant]} text-white shadow-lg border-transparent`
                  : 'bg-[#fffbf3]/75 text-stone-500 hover:bg-stone-100 border-stone-200'
              }`}
            >
              Lv.{lv.split(' ')[1]}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-stone-500 mt-3 text-center">
        {selectedLevels.length === 0
          ? 'レベルを選んでください'
          : `${selectedLevels.length} / ${LEVELS.length} レベル選択中`}
      </p>
    </div>
  );
}
