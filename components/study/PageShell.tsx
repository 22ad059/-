type Variant = 'emerald' | 'violet' | 'amber';

const ORBS: Record<Variant, [string, string, string]> = {
  emerald: ['bg-emerald-200/50', 'bg-amber-200/40',  'bg-red-100/40'],
  violet:  ['bg-indigo-200/50',  'bg-red-200/40',    'bg-amber-100/40'],
  amber:   ['bg-amber-200/50',   'bg-orange-200/50', 'bg-red-100/40'],
};

export default function PageShell({
  children,
  variant = 'emerald',
  contentKey,
}: {
  children: React.ReactNode;
  variant?: Variant;
  /** 値が変わるたびにコンテンツの入場アニメーションを再生する */
  contentKey?: string;
}) {
  const [a, b, c] = ORBS[variant];
  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-overlay" />
        <div className={`absolute -top-40 -right-40 w-96 h-96 ${a} rounded-full blur-3xl animate-float-a`} />
        <div className={`absolute -bottom-40 -left-40 w-96 h-96 ${b} rounded-full blur-3xl animate-float-b`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 ${c} rounded-full blur-3xl`} />
      </div>
      <div key={contentKey} className="relative w-full max-w-sm animate-fade-up">{children}</div>
    </div>
  );
}
