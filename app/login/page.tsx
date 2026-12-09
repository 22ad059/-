'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!passcode.trim() || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      if (res.ok) {
        // 開こうとしていたページへ戻る（このサイト内のパスだけ。ほかのサイトへは飛ばさない）
        const next = new URLSearchParams(window.location.search).get('next') ?? '';
        window.location.href = next.startsWith('/') && !next.startsWith('//') && !next.includes('\\') ? next : '/';
        return;
      }
      setError('合言葉が違います');
    } catch {
      setError('通信に失敗しました。もう一度お試しください');
    }
    setLoading(false);
  }

  return (
    <main className="flex-1 flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-[#fffbf3]/90 rounded-3xl shadow-lg shadow-stone-300/40 border border-stone-200 p-7 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-black font-mincho text-center tracking-wide bg-gradient-to-r from-red-700 via-amber-600 to-red-700 bg-clip-text text-transparent">
          英語・デ・古今東西ゲーム
        </h1>
        <label htmlFor="passcode" className="text-sm text-stone-600 text-center">
          合言葉を入力してください
        </label>
        <input
          id="passcode"
          type="password"
          autoFocus
          autoComplete="off"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          className="w-full rounded-xl border border-stone-300 bg-white/70 px-4 py-3 text-lg text-stone-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        {error && (
          <p role="alert" className="text-sm text-red-600 text-center">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading || !passcode.trim()}
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-blue-800 hover:from-indigo-500 hover:to-blue-700 text-white font-black py-3 disabled:opacity-50 transition-colors"
        >
          {loading ? '確認中…' : 'はじめる'}
        </button>
      </form>
    </main>
  );
}
