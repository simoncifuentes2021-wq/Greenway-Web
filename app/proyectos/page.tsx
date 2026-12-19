import type { Metadata } from 'next';
import { ProjectsIndexPage } from '@/components/projects-index-page';
import { StructuredData } from '@/components/structured-data';
import { createCorporatePageSchema } from '@/data/structured-data';

export const metadata: Metadata = {
  title: 'Proyectos de gestión ambiental',
  description: 'Ejemplo de cómo Greenway integra gestión de residuos, reciclaje, asesoría ambiental y medición de huella de carbono en producciones audiovisuales.',
  alternates: { canonical: '/proyectos' },
  openGraph: { title: 'Proyectos de gestión ambiental | Greenway', description: 'Soluciones ambientales para rodajes, producciones y proyectos audiovisuales.', url: '/proyectos', type: 'website', images: [] },
};

export default function Page() {
  return <><StructuredData data={createCorporatePageSchema('/proyectos', 'Proyectos')} /><ProjectsIndexPage /></>;
}
