import type { Metadata } from 'next';
import { AppGreenwayPage } from '@/components/app-greenway-page';

export const metadata: Metadata = {
  title: 'AppGreenway | Gestión y trazabilidad',
  description: 'Conoce AppGreenway, la plataforma digital que reúne información, registros, resultados y respaldos de los servicios Greenway contratados.',
  alternates: { canonical: '/app-greenway' },
};

export default function Page() {
  return <AppGreenwayPage />;
}
