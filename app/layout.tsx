import type { Metadata } from 'next';
import './globals.css';
import { site } from '@/lib/config';
export const metadata: Metadata = {
  title: `${site.brokerName} | Asesoría inmobiliaria`,
  description: `Explora opciones inmobiliarias y asesoría personalizada en ${site.city}. Sitio demostrativo de ${site.brokerName}.`,
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-MX"><body>{children}</body></html>;
}
