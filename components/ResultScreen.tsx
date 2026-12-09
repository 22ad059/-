import { ChatMessage } from '@/types/game';
import { LEVEL_COLORS } from '@/lib/constants';

interface ResultScreenProps {
  isPvP: boolean;
  losingPlayer: number | null;
  scores: { p1: number; p2: number };
  totalScore: number;
  history: ChatMessage[];
  theme: string;
  reason: string;
  /** スペルチェックモードで指摘に成功して勝った場合 true */
  spellWin?: boolean;
  onRematch: () => void;
  onReset: () => void;
  /** オンライン対戦: 自分のプレイヤー番号（表示を「あなた/相手」にする） */
  myPlayer?: 1 | 2;
  rematchLabel?: string;
  resetLabel?: string;
}

export default function ResultScreen({
  isPvP, losingPlayer, scores, totalScore, history, theme, reason, onRematch, onReset,
  myPlayer, rematchLabel = 'もう一回', resetLabel = 'ロビーへ',
}: ResultScreenProps) {
  const isOnline = myPlayer != null;
  // スペルチェックモードでAIが仕込んだタイポの一覧
  const misspelled = history.filter(h => h.correctWord);
  const winningPlayer = losingPlayer === 1 ? 2 : 1;
  // オンラインでは isUser が「自分の単語」を表すので、プレイヤー番号に読み替える
  const mineCount = history.filter(h => h.isUser).length;
  const theirsCount = history.length - mineCount;
  const p1Words = isOnline && myPlayer === 2 ? theirsCount : mineCount;
  const p2Words = isOnline && myPlayer === 2 ? mineCount : theirsCount;
  const soloWords = history.filter(h => h.isUser).length;
  // 両者合わせて何語続いたか（=ラリー数）
  const rallyCount = history.length;

  // ソロでは AI の単語を除き、自分が回答した単語だけを集計する
  const levelCounts = (isPvP ? history : history.filter(h => h.isUser))
    .reduce<Record<string, number>>((acc, h) => {
      if (h.level) acc[h.level] = (acc[h.level] || 0) + 1;
      return acc;
    }, {});


  return (
    <div className="w-full max-w-sm mx-auto flex flex-col gap-4">
      {/* 結果ヘッダー */}
      <div className="bg-[#fffbf3]/75 backdrop-blur-xl border border-stone-200 rounded-3xl overflow-hidden">
        <div className={`px-6 pt-8 pb-6 text-center ${
          isPvP
            ? 'bg-gradient-to-b from-amber-100 to-transparent'
            : 'bg-gradient-to-b from-indigo-100 to-transparent'
        }`}>
          <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-4">
            テーマ：{theme.toUpperCase()}
          </p>
          {isPvP ? (
            <>
              <p className="text-2xl font-black text-stone-700">
                {isOnline
                  ? (winningPlayer === myPlayer ? 'あなたの勝ち！' : 'あなたの負け…')
                  : `プレイヤー ${winningPlayer} の勝利！`}
              </p>
              {reason && (
                <p className="text-sm text-stone-500 mt-3 bg-[#fffbf3]/75 border border-stone-200 rounded-xl px-4 py-2">
                  {reason}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-5xl font-black text-stone-700 tabular-nums drop-shadow-[0_0_16px_rgba(129,140,248,0.5)]">
                {totalScore}
                <span className="text-lg font-bold text-stone-500 ml-1">pt</span>
              </p>
              <p className="text-stone-500 text-sm mt-1">トータルスコア</p>
              {reason && (
                <p className="text-sm text-stone-500 mt-3 bg-[#fffbf3]/75 border border-stone-200 rounded-xl px-4 py-2">
                  {reason}
                </p>
              )}
            </>
          )}
        </div>

        {/* スコア詳細 */}
        <div className="px-6 pb-6">
          {isPvP ? (
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center py-2 border-b border-stone-200">
                <span className="text-sm text-stone-500">続いたラリー</span>
                <span className="font-black text-stone-700">{rallyCount} 語</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {([1, 2] as const).map(p => {
                  const isWinner = p === winningPlayer;
                  const score = p === 1 ? scores.p1 : scores.p2;
                  const words = p === 1 ? p1Words : p2Words;
                  const gradient = p === 1 ? 'from-indigo-100 to-indigo-100 border-indigo-200' : 'from-rose-100 to-pink-100 border-rose-200';
                  return (
                    <div
                      key={p}
                      className={`rounded-2xl p-4 text-center border bg-gradient-to-br transition-all ${
                        isWinner ? gradient : 'border-stone-100 bg-[#fffbf3]/75 opacity-50'
                      }`}
                    >
                      <p className="text-xs font-bold text-stone-500 mb-1">
                        {isOnline ? (p === myPlayer ? 'あなた' : '相手') : `プレイヤー ${p}`}
                      </p>
                      <p className="text-3xl font-black text-stone-700">{score}</p>
                      <p className="text-xs text-stone-500 mt-1">{words} 単語</p>
                    </div>
                  );
                })}
              </div>
              {Object.keys(levelCounts).length > 0 && (
                <div>
                  <p className="text-xs text-stone-500 mb-2">JACET8000 レベル内訳</p>
                  <div className="flex gap-2 flex-wrap">
                    {(['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6', 'Level 7', 'Level 8', 'Unknown'] as const).map(lv =>
                      levelCounts[lv] ? (
                        <span key={lv} className={`border px-2.5 py-1 rounded-full text-xs font-black ${LEVEL_COLORS[lv]}`}>
                          {lv === 'Unknown' ? '圏外' : lv.replace('Level ', 'Lv.')} × {levelCounts[lv]}
                        </span>
                      ) : null
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-stone-200">
                <span className="text-sm text-stone-500">続いたラリー</span>
                <span className="font-black text-stone-700">{rallyCount} 語</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-stone-200">
                <span className="text-sm text-stone-500">回答した単語数</span>
                <span className="font-black text-stone-700">{soloWords} 語</span>
              </div>
              {Object.keys(levelCounts).length > 0 && (
                <div>
                  <p className="text-xs text-stone-500 mb-2">JACET8000 レベル内訳</p>
                  <div className="flex gap-2 flex-wrap">
                    {(['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5', 'Level 6', 'Level 7', 'Level 8', 'Unknown'] as const).map(lv =>
                      levelCounts[lv] ? (
                        <span
                          key={lv}
                          className={`border px-2.5 py-1 rounded-full text-xs font-black ${LEVEL_COLORS[lv]}`}
                        >
                          {lv === 'Unknown' ? '圏外' : lv.replace('Level ', 'Lv.')} × {levelCounts[lv]}
                        </span>
                      ) : null
                    )}
                  </div>
                </div>
              )}
              {misspelled.length > 0 && (
                <div>
                  <p className="text-xs text-stone-500 mb-2">AIが仕込んだスペルミス</p>
                  <div className="space-y-1.5">
                    {misspelled.map((m, i) => (
                      <div key={`${m.word}-${i}`} className="flex items-center gap-2 text-sm bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                        <span className="font-black text-rose-600 line-through">{m.word}</span>
                        <span className="text-stone-500">→</span>
                        <span className="font-black text-emerald-600">{m.correctWord}</span>
                        {m.translation && <span className="text-xs text-stone-500 ml-auto">{m.translation}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* アクションボタン */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onRematch}
          className="py-4 rounded-2xl font-black text-white bg-gradient-to-r from-indigo-600 to-blue-800 shadow-lg shadow-indigo-300/40 hover:from-indigo-500 hover:to-blue-700 transition-all active:scale-95"
        >
          {rematchLabel}
        </button>
        <button
          onClick={onReset}
          className="py-4 rounded-2xl font-black text-stone-600 bg-[#fffbf3]/75 border border-stone-200 hover:bg-stone-100 transition-all active:scale-95 backdrop-blur-sm"
        >
          {resetLabel}
        </button>
      </div>
    </div>
  );
}
