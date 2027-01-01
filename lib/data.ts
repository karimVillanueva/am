/** Datos estrictamente públicos. Sin API (o si falla), catálogo vacío y valores 0. Nunca incluir leads, ventas o BI aquí. */
export type Property = {
  id: string; title: string; location: string; priceMxn: number | null;
  areaM2: number | null; imageUrl: string | null; status: string;
};
export type PublicData = { properties: Property[]; activeProperties: number; projects: number; testimonials: string[] };
const emptyPublic: PublicData = { properties: [], activeProperties: 0, projects: 0, testimonials: [] };
async function safeGet(path: string): Promise<unknown | null> {
  const base = process.env.REI_API_BASE_URL;
  if (!base) return null;
  try {
    const url = new URL(path, base.endsWith('/') ? base : `${base}/`);
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (process.env.REI_API_TOKEN) headers.Authorization = `Bearer ${process.env.REI_API_TOKEN}`;
    const res = await fetch(url.toString(), { headers, cache: 'no-store', signal: AbortSignal.timeout(4000) });
    return res.ok ? await res.json() : null;
  } catch { return null; }
}
function numberOrZero(x: unknown) { return typeof x === 'number' && Number.isFinite(x) && x >= 0 ? x : 0; }
export async function getPublicData(): Promise<PublicData> {
  const raw = await safeGet('public/summary');
  if (!raw || typeof raw !== 'object') return emptyPublic;
  const v = raw as Record<string, unknown>;
  const properties: Property[] = Array.isArray(v.properties) ? v.properties.filter((p): p is Property =>
    !!p && typeof p === 'object' && typeof p.id === 'string' && typeof p.title === 'string' && typeof p.location === 'string'
  ) : [];
  return { properties, activeProperties: numberOrZero(v.activeProperties), projects: numberOrZero(v.projects), testimonials: Array.isArray(v.testimonials) ? v.testimonials.filter((x): x is string => typeof x === 'string') : [] };
}
