import Image from 'next/image';
import { InternalFlow } from '@/components/living-system/internal-flow';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ButtonLink } from '@/components/ui/button-link';

const capabilities = [
  'Gestión y valorización de residuos',
  'Implementación de puntos limpios',
  'Planificación y asesoría ambiental',
  'Medición de huella de carbono',
  'Acciones de economía circular',
];

const photos = [
  { src: '/media/temporary/greenway-audiovisual.jpg', alt: 'Imagen referencial de una producción audiovisual', className: 'row-span-2' },
  { src: '/media/temporary/greenway-operations.jpg', alt: 'Imagen referencial de gestión de residuos en terreno', className: '' },
  { src: '/media/temporary/greenway-field-assessment.jpg', alt: 'Imagen referencial de evaluación ambiental en terreno', className: '' },
];

export function ProjectsIndexPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="internal-hero pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
          <InternalFlow />
          <div className="container-site">
            <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Proyectos', href: '/proyectos' }]} />
            <div className="mt-12 max-w-5xl">
              <p className="eyebrow text-eco">Proyectos</p>
              <h1 className="display-title mt-5">Soluciones que toman forma en terreno.</h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">Conoce cómo nuestras capacidades ambientales pueden integrarse a distintos proyectos y operaciones.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="projects-list-title" className="section-space bg-white">
          <div className="container-site">
            <p className="eyebrow text-petroleum">Proyectos realizados · ejemplo de aplicación</p>
            <h2 id="projects-list-title" className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Sustentabilidad en la industria audiovisual.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Soluciones ambientales para rodajes, producciones y proyectos audiovisuales.</p>

            <article id="audiovisual" className="mt-12 grid scroll-mt-28 gap-10 border-t border-line pt-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
              <div>
                <div className="grid h-[420px] grid-cols-[1.45fr_1fr] grid-rows-2 gap-1 overflow-hidden rounded-2xl bg-sage sm:h-[570px]">
                  {photos.map((photo) => (
                    <div key={photo.src} className={`relative overflow-hidden ${photo.className}`}>
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 45vw, 80vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-5 text-muted">Imágenes referenciales. Este ejemplo no atribuye resultados a una producción específica.</p>
              </div>
              <div className="flex flex-col justify-center">
                <p className="eyebrow text-petroleum">Capacidades aplicadas</p>
                <p className="mt-6 text-lg leading-8 text-charcoal">Integramos gestión de residuos, reciclaje, economía circular, medición de huella de carbono y apoyo operativo para incorporar prácticas más sostenibles durante las distintas etapas de una producción.</p>
                <ul className="mt-9 divide-y divide-line border-y border-line text-base text-charcoal">
                  {capabilities.map((capability, index) => (
                    <li key={capability} className="flex gap-5 py-4"><span className="font-display text-xs font-bold text-eco">0{index + 1}</span>{capability}</li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="dg-medios-title" className="section-space bg-[#f2f6f3]">
          <div className="container-site grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
            <div>
              <p className="eyebrow text-petroleum">Alianza estratégica</p>
              <a href="https://dgmedios.com/experiencia/sustentabilidad" target="_blank" rel="noopener noreferrer" aria-label="Ver la alianza con DG Medios en su sitio web" className="mt-8 inline-flex rounded-full transition-transform duration-300 hover:scale-105">
                <Image src="/media/Logos/dg-medios.svg" alt="DG Medios" width={112} height={112} className="size-24 sm:size-28" />
              </a>
              <h2 id="dg-medios-title" className="section-title mt-5">Greenway + DG Medios.</h2>
            </div>
            <div className="self-end">
              <p className="text-lg leading-8 text-charcoal">Junto a DG Medios hemos llevado soluciones ambientales a espectáculos: gestión de residuos y reciclaje, medición de huella de carbono y espacios para asistir en bicicleta.</p>
              <p className="mt-5 text-base leading-7 text-muted">DG Medios cuenta en su sitio cómo se implementó esta colaboración y el trabajo de los equipos en terreno.</p>
              <a href="https://dgmedios.com/experiencia/sustentabilidad" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 border-b border-forest pb-2 font-display text-sm font-bold text-forest transition-colors hover:text-petroleum">Conocer la alianza en DG Medios <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section aria-labelledby="projects-cta-title" className="bg-eco py-16 sm:py-20 lg:py-28">
          <div className="container-site">
            <p className="eyebrow text-charcoal/65">Tu proyecto</p>
            <h2 id="projects-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">Construyamos una solución adaptada a tu operación.</h2>
            <ButtonLink href="/cotizar" className="mt-9">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
