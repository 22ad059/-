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
  genres: string[];
  selectedGenres: string[];
  onChange: (genres: string[]) => void;
  variant?: Variant;
}

export default function GenreSelector({ genres, selectedGenres, onChange, variant = 'emerald' }: Props) {
  const allSelected = genres.length > 0 && selectedGenres.length === genres.length;

  const toggle = (g: string) =>
    onChange(selectedGenres.includes(g)
      ? selectedGenres.filter(x => x !== g)
      : [...selectedGenres, g]);

  return (
    <div className="bg-[#fffbf3]/75 backdrop-blur-xl border border-stone-200 rounded-3xl p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">ジャンルを選択</p>
        <button
          onClick={() => onChange(allSelected ? [] : [...genres])}
          className={`text-xs font-bold transition-colors ${LINK[variant]}`}
        >
          {allSelected ? '全解除' : '全選択'}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {genres.map(genre => {
          const active = selectedGenres.includes(genre);
          return (
            <button
              key={genre}
              onClick={() => toggle(genre)}
              className={`px-3 py-1.5 rounded-full text-sm font-bold transition-all border ${
                active
                  ? `bg-gradient-to-r ${ACTIVE[variant]} text-white shadow-lg border-transparent`
                  : 'bg-[#fffbf3]/75 text-stone-500 hover:bg-stone-100 border-stone-200'
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-stone-500 mt-3 text-center">
        {selectedGenres.length === 0
          ? 'ジャンルを選んでください'
          : `${selectedGenres.length} / ${genres.length} ジャンル選択中`}
      </p>
    </div>
  );
}
