/**
 * 判定やテーマ作りに使う OpenAI のモデル。
 * gpt-4o-mini は 2027-01-14 に API から廃止されるため、後継の gpt-6-luna を使う。
 * gpt-6-luna は推論モデルなので、推論を切る（reasoning_effort: 'none'）と速く、temperature も指定できる。
 */
export const AI_MODEL = process.env.AI_MODEL_OVERRIDE || 'gpt-6-luna';

/** chat.completions.create に渡すモデル指定と温度 */
export function aiParams(temperature: number) {
  if (AI_MODEL.startsWith('gpt-4o')) return { model: AI_MODEL, temperature };
  return { model: AI_MODEL, reasoning_effort: 'none' as const, temperature };
}
