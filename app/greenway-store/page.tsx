import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ButtonLink } from '@/components/ui/button-link';

export const metadata: Metadata = {
  title: 'Greenway Store | Aseo y reciclaje',
  description: 'Explora líneas de productos de aseo y reciclaje para eventos y operaciones. Consulta opciones y disponibilidad con Greenway.',
  alternates: { canonical: '/greenway-store' },
};

const lines = [
  {
    number: '01',
    title: 'Aseo para cada operación',
    description: 'Insumos y equipamiento para mantener espacios preparados antes, durante y después de una actividad.',
    items: ['Insumos de limpieza', 'Bolsas y consumibles', 'Equipamiento de apoyo'],
    image: '/limpieza/Imagen1.jpg',
    alt: 'Espacio interior limpio, imagen de referencia para la línea de aseo',
    href: '/cotizar?servicio=limpieza',
  },
  {
    number: '02',
    title: 'Reciclaje en terreno',
    description: 'Alternativas para separar, señalizar y acopiar materiales según los flujos y dimensiones de tu proyecto.',
    items: ['Contenedores diferenciados', 'Bolsas y maxisacos', 'Señalética para puntos de separación'],
    image: '/media/temporary/greenway-operations.jpg',
    alt: 'Puntos de separación de residuos, imagen referencial',
    href: '/cotizar?servicio=reciclaje',
  },
];

export default function GreenwayStorePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="internal-hero overflow-hidden pb-20 pt-28 text-white sm:pb-28 sm:pt-36">
          <div className="container-site">
            <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Greenway Store', href: '/greenway-store' }]} />
            <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
              <div>
                <p className="eyebrow text-sage">Greenway Store</p>
                <h1 className="display-title mt-5">Lo que tu operación necesita, en un solo lugar.</h1>
              </div>
              <p className="max-w-md text-lg leading-8 text-white/75">Explora opciones de aseo y reciclaje para preparar tus espacios y facilitar una gestión más ordenada.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="store-lines-title" className="section-space bg-white">
          <div className="container-site">
            <p className="eyebrow text-petroleum">Líneas de producto</p>
            <h2 id="store-lines-title" className="section-title mt-5 max-w-4xl">Soluciones para usar en terreno.</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted">Las opciones y su disponibilidad se definen según el proyecto. Las imágenes muestran aplicaciones referenciales.</p>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {lines.map((line) => (
                <article key={line.number} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="relative h-[300px] overflow-hidden bg-sage sm:h-[390px]">
                    <Image src={line.image} alt={line.alt} fill sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-5 left-5 rounded-full bg-forest/85 px-4 py-2 text-[.65rem] uppercase tracking-[.15em] text-white">Imagen referencial</span>
                  </div>
                  <div className="p-7 sm:p-10">
                    <p className="eyebrow text-petroleum">Línea {line.number}</p>
                    <h3 className="mt-4 font-display text-[clamp(2rem,3vw,3rem)] font-semibold leading-none tracking-[-.045em]">{line.title}</h3>
                    <p className="mt-5 max-w-xl leading-7 text-muted">{line.description}</p>
                    <ul className="mt-7 space-y-3 border-t border-line pt-7 text-sm text-charcoal">
                      {line.items.map((item) => <li key={item} className="flex items-center gap-3"><span aria-hidden="true" className="size-1.5 rounded-full bg-eco" />{item}</li>)}
                    </ul>
                    <Link href={line.href} className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-forest font-bold text-forest">Consultar opciones <span aria-hidden="true">↗</span></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="store-cta-title" className="bg-sage py-16 sm:py-24">
          <div className="container-site">
            <p className="eyebrow text-forest">Una propuesta a tu medida</p>
            <h2 id="store-cta-title" className="section-title mt-5 max-w-4xl">Hablemos de los productos que necesitas.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/80">Cuéntanos los espacios, volúmenes y condiciones de tu proyecto para recomendarte las alternativas adecuadas.</p>
            <ButtonLink href="/cotizar" className="mt-9">Solicitar cotización <span aria-hidden="true">→</span></ButtonLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
