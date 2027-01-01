/** Contrato preparado para un backend futuro. Sin API (o si falla), valores vacíos/0. */
export type Property = {
  id: string; title: string; location: string; priceMxn: number | null;
  areaM2: number | null; imageUrl: string | null; status: string;
};
export type PublicData = { properties: Property[]; activeProperties: number; projects: number; testimonials: string[] };
export type DashboardData = {
  leads: number; qualifiedLeads: number; appointments: number; closedSales: number;
  conversionRate: number; propertyViews: number; activeProperties: number;
  recentLeads: { id: string; name: string; date: string; status: string }[];
};
const emptyPublic: PublicData = { properties: [], activeProperties: 0, projects: 0, testimonials: [] };
const emptyDashboard: DashboardData = {
  leads: 0, qualifiedLeads: 0, appointments: 0, closedSales: 0,
  conversionRate: 0, propertyViews: 0, activeProperties: 0, recentLeads: [],
};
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
export async function getDashboardData(): Promise<DashboardData> {
  // No consultar una API privada hasta habilitar autenticación real para /admin.
  // Esto evita exponer leads o tokens en un despliegue de demostración.
  return emptyDashboard;
}
