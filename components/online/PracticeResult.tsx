'use client';
import type { PlayerNo, RoomState } from '@/lib/online';
import { playerLabel } from '@/lib/online';
import { sameWord } from '@/lib/wordMatch';
import WordCardGrid from '@/components/study/WordCardGrid';
import { ResultButtons } from '@/components/online/BattleResult';

interface Props {
  room: RoomState;
  myPlayer: PlayerNo;
  onRematch: () => void;
  onToLobby: () => void;
  onLeave: () => void;
}

/** オンライン練習ゲームの結果（協力: チームの成績 / 競争: 順位）と、出せなかった単語 */
export default function PracticeResult({ room, myPlayer, onRematch, onToLobby, onLeave }: Props) {
  const coop = room.settings.practiceMode === 'coop';
  const players = room.players.filter(p => p.inGame);
  // 競争の順位: 残った人（点数順）→ 後から脱落した人ほど上
  const ranked = [
    ...players.filter(p => !p.eliminated).sort((a, b) => b.score - a.score),
    ...[...room.eliminations].reverse()
      .map(e => players.find(p => p.no === e.player))
      .filter((p): p is NonNullable<typeof p> => !!p),
  ];
  const remaining = room.wordList.filter(w => !room.history.some(h => sameWord(h.word, w.word)));
  const used = room.wordList.length - remaining.length;
  const hintUsed = room.history.filter(h => h.hinted).length;
  const spellFixed = room.history.filter(h => h.typedAs).length;
  const here = room.players.filter(p => p.connected).length;

  const title = coop
    ? (room.cleared ? 'クリア！' : 'おつかれさま！')
    : room.winner === null ? '引き分け' : room.winner === myPlayer ? 'あなたの勝ち！' : `${playerLabel(room.winner, myPlayer)}の勝ち！`;

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
      <div className="bg-[#fffbf3]/75 backdrop-blur-xl border border-stone-200 rounded-3xl overflow-hidden">
        <div className="px-6 pt-8 pb-5 text-center bg-gradient-to-b from-amber-100 to-transparent">
          <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-3">
            練習ゲーム・{coop ? '協力' : '競争'}／{room.settings.genres.join('・')}
          </p>
          <p className="text-2xl font-black text-stone-700">{title}</p>
          {room.reason && <p className="text-sm text-stone-600 mt-3">{room.reason}</p>}
          <p className="text-sm text-stone-600 mt-3">
            {used} / {room.wordList.length} 語を出しました{coop && hintUsed > 0 ? `（うちヒント ${hintUsed} 語）` : ''}
          </p>
          <p className="text-xs text-stone-600 mt-1">
            つづり修正 {spellFixed} 回
          </p>
        </div>

        {/* 一人ひとりの成績 */}
        <ol className="px-5 pb-5 flex flex-col gap-1.5">
          {(coop ? players : ranked).map((p, i) => (
            <li key={p.no} className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 border ${
              !coop && i === 0 && room.winner !== null ? 'bg-amber-100 border-amber-300' : 'bg-[#fffbf3]/75 border-stone-200'
            }`}>
              {!coop && <span className="w-6 text-center font-black text-stone-600 tabular-nums">{i + 1}</span>}
              <div className="flex-1 min-w-0">
                <p className="font-black text-stone-700 text-sm">{playerLabel(p.no, myPlayer)}</p>
                {!coop && p.eliminated && (
                  <p className="text-[11px] text-stone-500 truncate">
                    脱落：{room.eliminations.find(e => e.player === p.no)?.reason ?? ''}
                  </p>
                )}
              </div>
              <p className="text-xs text-stone-600">{p.words} 語{p.spellFixes > 0 ? `・つづり修正 ${p.spellFixes}` : ''}{p.misses > 0 ? `・ミス ${p.misses}` : ''}</p>
              <p className="font-black text-stone-700 tabular-nums w-16 text-right">{p.score}<span className="text-[10px] text-stone-500 ml-0.5">pt</span></p>
            </li>
          ))}
        </ol>

        {remaining.length > 0 && (
          <div className="px-5 pb-5">
            <p className="text-xs font-bold text-stone-500 mb-2">出せなかった単語 {remaining.length} 語</p>
            <div className="max-h-80 overflow-y-auto pr-1">
              <WordCardGrid words={remaining} />
            </div>
          </div>
        )}
      </div>

      <ResultButtons myPlayer={myPlayer} here={here} onRematch={onRematch} onToLobby={onToLobby} onLeave={onLeave} />
    </div>
  );
}
