import { InternalFlow } from '@/components/living-system/internal-flow';
import Link from 'next/link';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ButtonLink } from '@/components/ui/button-link';
import { ServiceIcon } from '@/components/ui/service-icon';
import { ReferenceMedia } from '@/components/ui/reference-media';
import type { ServicePageContent } from '@/data/service-pages';
import { serviceDirectory, whatsappNumber } from '@/data/site';
import styles from './recycling-detail.module.css';
import { RecyclingStageCards } from './recycling-stage-cards';
import cleaningStyles from './cleaning-landing.module.css';
import { CircularEconomyPage } from './circular-economy-page';
import { CarbonFootprintPage } from './carbon-footprint-page';

const recyclingStages = [
  {
    title: 'Planificación',
    description: 'Diseñamos la operación según las características del proyecto.',
    detail: 'Definimos los flujos de residuos, los espacios, los recursos y la logística necesaria para cada etapa.',
  },
  {
    title: 'Separación',
    description: 'Facilitamos la correcta clasificación de los residuos.',
    detail: 'Organizamos puntos limpios, señalética y apoyo de monitores ambientales según el alcance acordado.',
  },
  {
    title: 'Gestión',
    description: 'Coordinamos la recolección y el manejo de materiales.',
    detail: 'Supervisamos el acopio, transporte y destino de cada flujo, priorizando su recuperación.',
  },
  {
    title: 'Evaluación',
    description: 'Medimos y documentamos los resultados de la operación.',
    detail: 'Reunimos indicadores y registros para revisar lo realizado e identificar oportunidades de mejora.',
  },
] as const;

export function ServiceDetailPage({ service }: { service: ServicePageContent }) {
  if (service.slug === 'limpieza') return <CleaningLanding />;
  if (service.slug === 'economia-circular') return <CircularEconomyPage />;
  if (service.slug === 'huella-de-carbono') return <CarbonFootprintPage />;
  if (service.slug === 'asesoria-ambiental') return <EnvironmentalAdvisoryPage service={service} />;
  if (service.slug === 'manejo-de-residuos') return <WasteManagementPage service={service} />;
  if (service.slug === 'movilidad-sostenible') return <SustainableMobilityPage service={service} />;
  const mode = getServiceMode(service.slug);
  return (
    <>
      <SiteHeader />
      <main data-service-mode={mode}>
        <ServiceHero service={service} />
        {service.slug !== 'energias-renovables' && <ServiceIntroduction service={service} />}
        <ServiceFeatures service={service} />
        {service.slug === 'energias-renovables' && <SolarPartnerSection />}
        {service.slug !== 'reciclaje' && service.slug !== 'energias-renovables' && <ServiceProcess service={service} />}
        {service.slug !== 'reciclaje' && <ServiceProof service={service} />}
        <ServiceApplications service={service} />
        {service.slug !== 'energias-renovables' && <ServiceRelated service={service} />}
        <ServiceCta service={service} />
      </main>
      <SiteFooter />
    </>
  );
}

function SustainableMobilityPage({ service }: { service: ServicePageContent }) {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero service={service} />
        <section aria-label="Soluciones de movilidad sostenible" className="section-space bg-white">
          <div className="container-site">
            <p className="eyebrow text-petroleum">Alcance del servicio</p>
            <p className="mt-5 max-w-4xl font-display text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-tight tracking-[-0.035em] text-charcoal">Implementamos soluciones que facilitan el uso de medios de transporte sostenibles. Integramos alternativas que contribuyen a reducir el impacto ambiental de cada proyecto.</p>
            <div className="mt-14 divide-y divide-line border-y border-line">
              <article className="grid gap-9 py-12 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-20">
                <ReferenceMedia src="/media/temporary/greenway-clean-energy.jpg" alt="Bicicleta en un espacio exterior de operación" label="Movilidad / referencia 01" disclaimer="Imagen referencial; bicicleteros por fotografiar" className="min-h-[340px] sm:min-h-[480px]" imageClassName="object-[85%_center]" />
                <div>
                  <p className="font-display text-sm font-bold text-eco">01</p>
                  <h2 className="mt-5 font-display text-[clamp(2.1rem,4vw,3.8rem)] font-semibold leading-none tracking-[-0.05em] text-charcoal">Estacionamientos para bicicletas</h2>
                  <p className="mt-6 text-lg leading-8 text-muted">Implementamos y gestionamos áreas de estacionamiento para bicicletas durante eventos, facilitando el acceso de los asistentes que eligen este medio de transporte y promoviendo alternativas de desplazamiento con menor impacto ambiental.</p>
                  <h3 className="mt-8 font-display text-lg font-semibold text-charcoal">El servicio considera</h3>
                  <ul className="mt-4 space-y-3 text-base leading-7 text-muted">
                    <li><strong className="text-charcoal">Bicicleteros:</strong> implementación de infraestructura para estacionamiento de bicicletas.</li>
                    <li><strong className="text-charcoal">Traslado e instalación:</strong> montaje y habilitación del espacio en el recinto.</li>
                    <li><strong className="text-charcoal">Demarcación y señalización:</strong> identificación y organización del área de estacionamiento.</li>
                    <li><strong className="text-charcoal">Supervisión:</strong> organización y supervisión del espacio durante el evento.</li>
                    <li><strong className="text-charcoal">Desmontaje y retiro:</strong> retiro de la infraestructura al finalizar la operación.</li>
                  </ul>
                  <p className="mt-7 text-base leading-7 text-muted"><strong className="text-charcoal">Medición y reporte de uso:</strong> registramos la cantidad de bicicletas recibidas y elaboramos un reporte que permite utilizar este dato como indicador de movilidad sostenible del evento.</p>
                </div>
              </article>
              <article className="grid gap-9 py-12 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-20">
                <ReferenceMedia src="/media/temporary/greenway-clean-energy.jpg" alt="Vehículo eléctrico en una operación exterior" label="Movilidad / referencia 02" disclaimer="Imagen referencial; motos eléctricas por fotografiar" className="min-h-[340px] sm:min-h-[480px] lg:order-2" imageClassName="object-[80%_center]" />
                <div>
                  <p className="font-display text-sm font-bold text-eco">02</p>
                  <h2 className="mt-5 font-display text-[clamp(2.1rem,4vw,3.8rem)] font-semibold leading-none tracking-[-0.05em] text-charcoal">Motos eléctricas</h2>
                  <p className="mt-6 text-lg leading-8 text-muted">Ponemos a disposición motos eléctricas para facilitar los desplazamientos internos y apoyar la logística operativa durante eventos masivos, ferias, rodajes y producciones en terreno. Son una alternativa silenciosa y eficiente, sin emisiones directas durante su uso, ideales para el traslado de personal de producción, seguridad, limpieza y organización dentro de recintos y espacios de gran extensión.</p>
                  <h3 className="mt-8 font-display text-lg font-semibold text-charcoal">El servicio incluye</h3>
                  <ul className="mt-4 grid gap-3 text-base leading-7 text-muted sm:grid-cols-2">
                    <li>Entrega en terreno</li>
                    <li>Carga previa</li>
                    <li>Mantención básica</li>
                    <li>Asistencia de staff en terreno</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>
        <ServiceProof service={service} />
        <ServiceCta service={service} />
      </main>
      <SiteFooter />
    </>
  );
}

const wasteEquipment = [
  { title: 'Contenedores', description: 'Alternativas para el almacenamiento y acopio de residuos orgánicos e inorgánicos.', options: '120, 240 y 1.000 L', image: '/media/temporary/greenway-operations.jpg' },
  { title: 'Tolvas', description: 'Equipamiento para el acopio de residuos de gran volumen.', options: '5, 20 y 30 m³', image: '/media/temporary/greenway-field-assessment.jpg' },
  { title: 'Compactadoras', description: 'Equipos para reducir el volumen de residuos valorizables y optimizar el espacio de almacenamiento.', options: 'Potencia de 6 HP', image: '/media/temporary/greenway-operations.jpg' },
  { title: 'Maxisacas', description: 'Para el almacenamiento y traslado de materiales.', options: '1 m³', image: '/media/temporary/greenway-field-assessment.jpg' },
  { title: 'Bolsas impresas', description: 'Facilitan la recolección y separación de residuos con tu marca.', options: '60, 120 y 240 L', image: '/media/temporary/greenway-operations.jpg' },
];

const wasteDestinations = [
  { title: 'Reciclaje', description: 'Recuperación y valorización de materiales aprovechables.', image: '/media/temporary/greenway-operations.jpg' },
  { title: 'Compostaje', description: 'Tratamiento y aprovechamiento de residuos orgánicos.', image: '/media/temporary/greenway-field-assessment.jpg' },
  { title: 'Valorización', description: 'Alternativas para recuperar y aprovechar materiales.', image: '/media/temporary/greenway-operations.jpg' },
  { title: 'Disposición final', description: 'Derivación de residuos a instalaciones autorizadas.', image: '/media/temporary/greenway-field-assessment.jpg' },
];

function WasteManagementPage({ service }: { service: ServicePageContent }) {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero service={service} />
        <section aria-labelledby="waste-equipment-title" className="section-space bg-white">
          <div className="container-site">
            <p className="eyebrow text-petroleum">Infraestructura</p>
            <h2 id="waste-equipment-title" className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Infraestructura y soluciones operativas</h2>
            <p className="mt-6 max-w-3xl text-xl font-semibold text-charcoal">Equipamiento para cada necesidad.</p>
            <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">Disponemos de distintas alternativas para el acopio, almacenamiento y manejo de residuos, considerando los espacios, volúmenes y características de cada evento.</p>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {wasteEquipment.map((item, index) => (
                <article key={item.title} className={`overflow-hidden border border-line bg-ivory ${index === 4 ? 'md:col-span-2 md:grid md:grid-cols-2' : ''}`}>
                  <ReferenceMedia src={item.image} alt={`Referencia visual de una operación de residuos para ${item.title.toLowerCase()}`} label={`Equipamiento / 0${index + 1}`} disclaimer="Imagen referencial; fotografía específica pendiente" className="min-h-[240px] sm:min-h-[300px]" />
                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.035em] text-charcoal">{item.title}</h3>
                    <p className="mt-3 max-w-xl leading-7 text-muted">{item.description}</p>
                    <p className="mt-6 border-t border-line pt-4 text-sm font-semibold text-petroleum">Opciones: {item.options}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="waste-transport-title" className="section-space bg-ivory">
          <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow text-petroleum">Operación en terreno</p>
              <h2 id="waste-transport-title" className="mt-5 font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Retiro y transporte de residuos</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">Gestionamos servicios de recolección y transporte mediante operadores autorizados, coordinando frecuencias, capacidades y logística.</p>
            </div>
            <ReferenceMedia src="/media/temporary/greenway-operations.jpg" alt="Referencia visual de gestión de residuos en terreno" label="Retiro y transporte" disclaimer="Imagen referencial; fotografía de transporte pendiente" className="min-h-[360px] sm:min-h-[460px]" />
          </div>
        </section>
        <section aria-labelledby="waste-destinations-title" className="section-space bg-white">
          <div className="container-site">
            <p className="eyebrow text-petroleum">Destino de los residuos</p>
            <h2 id="waste-destinations-title" className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Valorización y disposición final</h2>
            <p className="mt-6 max-w-3xl text-xl font-semibold text-charcoal">Cada residuo debe llegar al destino adecuado.</p>
            <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">Gestionamos diferentes alternativas considerando la naturaleza y clasificación de los residuos, priorizando su reutilización o recuperación cuando sea posible.</p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {wasteDestinations.map((item, index) => (
                <article key={item.title} className="overflow-hidden border border-line bg-ivory">
                  <ReferenceMedia src={item.image} alt="Imagen referencial de una operación de gestión de residuos" label={`Destino / 0${index + 1}`} disclaimer="Imagen referencial; reemplazar por registro específico" className="min-h-[240px] sm:min-h-[300px]" />
                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-semibold text-charcoal">{item.title}</h3>
                    <p className="mt-2 leading-7 text-muted">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <ServiceProof service={service} />
        <section aria-labelledby="waste-cta-title" className="bg-sage py-16 sm:py-20 lg:py-28">
          <div className="container-site">
            <p className="eyebrow text-charcoal/65">Próximo paso</p>
            <h2 id="waste-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">Nos ajustamos a las necesidades de tu proyecto</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/70">Contáctanos y encontremos la solución adecuada para tu operación.</p>
            <ButtonLink href="/cotizar?servicio=manejo-de-residuos" className="mt-9">Solicita una cotización <span aria-hidden="true">→</span></ButtonLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

const advisoryAreas = [
  { title: 'Materiales y procesos', description: 'Revisamos materiales, productos y procesos para identificar alternativas más sostenibles y oportunidades de optimización.' },
  { title: 'Manuales de sustentabilidad', description: 'Elaboramos manuales de manejo de residuos y sustentabilidad para orientar al personal y mejorar la operación en terreno.' },
  { title: 'Análisis de ciclo de vida (ACV)', description: 'Evaluamos escenografías, merchandising y otros elementos, considerando su impacto desde la selección de materiales hasta su disposición final.' },
  { title: 'Eficiencia y circularidad', description: 'Proponemos mejoras para fortalecer la trazabilidad, aprovechar los recursos y fomentar la reutilización de materiales.' },
  { title: 'Normativa ambiental', description: 'Apoyamos la identificación de requisitos y el cumplimiento de las normativas ambientales vigentes aplicables a cada proyecto.' },
];

function EnvironmentalAdvisoryPage({ service }: { service: ServicePageContent }) {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero service={service} />
        <section aria-labelledby="advisory-areas-title" className="section-space bg-ivory">
          <div className="container-site grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow text-petroleum">Asesoría ambiental</p>
              <h2 id="advisory-areas-title" className="mt-5 max-w-xl font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Áreas de especialización</h2>
            </div>
            <ol className="border-t border-line">
              {advisoryAreas.map((area, index) => (
                <li key={area.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-6 sm:gap-7">
                  <span className="font-display text-sm font-bold text-eco">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-charcoal">{area.title}</h3>
                    <p className="mt-2 max-w-2xl text-base leading-7 text-muted">{area.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section aria-labelledby="advisory-standard-title" className="section-space bg-white">
          <div className="container-site grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <p className="eyebrow text-petroleum">Alcance del servicio</p>
              <h2 id="advisory-standard-title" className="mt-5 max-w-xl font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Un estándar que guía nuestro trabajo</h2>
            </div>
            <div className="border-l-2 border-eco bg-ivory p-8 sm:p-10">
              <p className="eyebrow text-petroleum">Eventos sustentables</p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-charcoal">ISO 20121</h3>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">Incorporamos los lineamientos de ISO 20121 para orientar la gestión sostenible de eventos, considerando sus impactos ambientales, sociales y económicos.</p>
            </div>
          </div>
        </section>
        <section aria-labelledby="advisory-cta-title" className="bg-sage py-16 sm:py-20 lg:py-28">
          <div className="container-site">
            <p className="eyebrow text-charcoal/65">Próximo paso</p>
            <h2 id="advisory-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">No se trata sólo de cumplir. Se trata de hacerlo mejor.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/70">Te ayudamos a mejorar tu gestión ambiental con soluciones pensadas para las necesidades reales de tu operación.</p>
            <ButtonLink href="/cotizar?servicio=asesoria-ambiental" className="mt-9">Conversemos <span aria-hidden="true">→</span></ButtonLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

const cleaningOptions = [
  {
    title: 'Limpieza en eventos',
    description: 'Limpieza antes, durante y después de cada evento.',
    href: '/servicios/limpieza/eventos',
    image: '/media/limpieza/Imagen2.jpg',
    alt: 'Estación de lavado de vasos reutilizables instalada en un evento',
    label: 'EVENTOS Y PRODUCCIONES',
  },
  {
    title: 'Limpieza domiciliaria',
    description: 'Limpieza profunda adaptada a cada vivienda.',
    href: '/servicios/limpieza/domiciliaria',
    image: '/media/limpieza/Imagen1.jpg',
    alt: 'Living de una vivienda para servicio de limpieza domiciliaria profunda',
    label: 'HOGAR',
  },
];

function CleaningLanding() {
  return (
    <>
      <SiteHeader />
      <main className="bg-ivory">
        <section className="relative isolate flex min-h-[650px] flex-col overflow-hidden bg-forest pb-16 pt-28 text-white sm:min-h-[720px] sm:pb-20 sm:pt-32">
          <Image src="/media/limpieza/Imagen2.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/95 via-forest/75 to-forest/30" />
          <div className="container-site flex flex-1 flex-col">
            <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Servicios', href: '/servicios' }, { name: 'Limpieza', href: '/servicios/limpieza' }]} />
            <div className="mt-auto max-w-3xl pt-16">
              <p className="eyebrow text-eco">Servicio de limpieza</p>
              <h1 className="display-title mt-5">Limpieza integral</h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">Soluciones profesionales para eventos y hogares, diseñadas según cada espacio y necesidad.</p>
            </div>
            <p className="mt-12 text-xs font-semibold uppercase tracking-[.14em] text-white/65">Fotografía referencial</p>
          </div>
        </section>
        <section className="section-space">
          <div className="container-site">
            <div className="grid gap-6 lg:grid-cols-2">
              {cleaningOptions.map((option) => (
                <Link key={option.href} href={option.href} className={`group ${cleaningStyles.option}`}>
                  <ReferenceMedia src={option.image} alt={option.alt} label={option.label} disclaimer="" className="min-h-[300px] sm:min-h-[420px]" />
                  <div className="flex items-start justify-between gap-6 p-7 sm:p-9">
                    <div>
                      <p className="eyebrow text-eco">{option.label}</p>
                      <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-charcoal sm:text-4xl">{option.title}</h2>
                      <p className="mt-4 max-w-xl leading-7 text-muted">{option.description}</p>
                      <span className={cleaningStyles.discover}>Conocer servicio <span aria-hidden="true">↗</span></span>
                    </div>
                    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-charcoal transition-transform duration-500 group-hover:translate-x-1">↗</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function ServiceHero({ service }: { service: ServicePageContent }) {
  if (service.slug === 'reciclaje') {
    return (
      <section className={styles.hero}>
        <div className="container-site">
          <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Servicios', href: '/servicios' }, { name: service.eyebrow, href: '/servicios/reciclaje' }]} />
          <div className={styles.heroCopy}>
            <h1 className="display-title">{service.title}</h1>
            <p>{service.heroDescription}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/cotizar?servicio=reciclaje" className="!border-white !bg-white !text-petroleum hover:!bg-sage">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
              <ButtonLink href="/servicios" variant="secondary" className="!border-white/60 !text-white hover:!bg-white hover:!text-charcoal">Conocer otros servicios</ButtonLink>
            </div>
          </div>
          <p className={styles.heroPhotoNote}>Fotografía referencial</p>
        </div>
      </section>
    );
  }
  return (
    <section className="relative isolate flex min-h-[670px] flex-col overflow-hidden bg-forest pb-16 pt-28 text-white sm:min-h-[720px] sm:pb-20 sm:pt-32 lg:min-h-[760px] lg:pb-24 lg:pt-36">
      <Image src={getServiceReference(service.slug)} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/95 via-forest/78 to-forest/30" />
      <InternalFlow />
      <div className="container-site flex flex-1 flex-col">
        <Breadcrumbs
          light
          items={[
            { name: 'Inicio', href: '/' },
            { name: 'Servicios', href: '/servicios' },
            { name: service.eyebrow, href: `/servicios/${service.slug}` },
          ]}
        />
        <div className="mt-auto max-w-4xl pt-16">
          <div>
            <div className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-full border border-white/25 text-eco"><ServiceIcon slug={service.slug} className="size-6" /></span><p className="eyebrow text-eco">{service.eyebrow}</p></div>
            <h1 className="display-title mt-6 max-w-4xl text-balance">{service.title}</h1>
            <p className="mt-7 max-w-2xl text-[clamp(1.05rem,1.5vw,1.25rem)] leading-8 text-white/75">{service.heroDescription}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {service.slug === 'energias-renovables' ? (
                <ButtonLink href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera conversar sobre un proyecto de energía solar.')}`} className="!border-eco !bg-eco !text-white hover:!bg-forest">Conversemos sobre tu proyecto <span aria-hidden="true">↗</span></ButtonLink>
              ) : (
<ButtonLink href={`/cotizar?servicio=${service.slug}`} className="!border-eco !bg-eco !text-white hover:!bg-forest">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
              )}
              <ButtonLink href="/servicios" variant="secondary" className="!border-white/45 !text-white hover:!bg-white hover:!text-charcoal">Conocer otros servicios</ButtonLink>
            </div>
          </div>
        </div>
        <p className="mt-12 text-xs font-semibold uppercase tracking-[.14em] text-white/65">Fotografía referencial</p>
      </div>
    </section>
  );
}

function ServiceIntroduction({ service }: { service: ServicePageContent }) {
  if (service.slug === 'reciclaje') {
    return (
      <section aria-labelledby="service-introduction-title" className={styles.introduction}>
        <div className="container-site">
          <div className={styles.introHeading}>
            <h2 id="service-introduction-title">Gestionamos cada etapa del reciclaje</h2>
            <p>Diseñamos y coordinamos cada fase para lograr una gestión eficiente y trazable.</p>
          </div>
          <RecyclingStageCards stages={recyclingStages} />
        </div>
      </section>
    );
  }
  if (['manejo-de-residuos', 'movilidad-sostenible'].includes(service.slug)) {
    return (
      <section aria-labelledby="service-introduction-title" className="section-space bg-ivory">
        <div className="container-site">
          <div className="mx-auto max-w-4xl text-center">
            <h2 id="service-introduction-title" className="font-display text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">{service.introductionTitle}</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted">{service.introduction}</p>
          </div>
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="mb-4 font-display text-xl font-bold text-charcoal">{service.includesTitle ?? 'Incluye'}</h3>
            <ul className="divide-y divide-line border-y border-line">
              {service.includes?.map((item) => (
                <li key={item.highlight} className="grid grid-cols-[1.25rem_1fr] gap-3 py-5 text-base leading-7 text-charcoal/85 sm:py-6">
                  <span aria-hidden="true" className="mt-2.5 size-2 rounded-full bg-eco" />
                  <p><strong className="font-semibold text-charcoal">{item.highlight}</strong> {item.description}</p>
                </li>
              ))}
            </ul>
            {service.closingNote ? <p className="mt-7 border-l-2 border-eco pl-5 text-base leading-7 text-muted sm:text-lg">{service.closingNote}</p> : null}
            {service.closingParagraphs?.map((paragraph) => <p key={paragraph} className="mt-5 text-base leading-7 text-muted sm:text-lg">{paragraph}</p>)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="service-introduction-title" className="section-space bg-ivory">
      <div className="container-site grid gap-12 lg:grid-cols-[.86fr_1.14fr] lg:gap-20">
        <div>
          {!['reciclaje', 'economia-circular', 'huella-de-carbono', 'asesoria-ambiental'].includes(service.slug) && <p className="eyebrow text-petroleum">Qué resuelve</p>}
          <h2 id="service-introduction-title" className={`${service.slug === 'reciclaje' ? '' : 'mt-5'} font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal`}>{service.introductionTitle}</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{service.introduction}</p>
        </div>
        {['economia-circular', 'huella-de-carbono', 'asesoria-ambiental'].includes(service.slug) ? (
          <div className="self-end">
            <p className="mb-4 font-display text-xl font-bold text-charcoal">Incluye:</p>
            <ul className="divide-y divide-line border-y border-line">
              {service.outcomes.map((outcome) => <li key={outcome} className="grid grid-cols-[1.25rem_1fr] gap-3 py-4 text-base leading-7 text-charcoal/85 sm:py-5"><span aria-hidden="true" className="mt-3 size-2 rounded-full bg-eco" />{outcome}</li>)}
            </ul>
          </div>
        ) : (
          <ol className="self-end border-y border-line">
            {service.outcomes.map((outcome, index) => (
              <li key={outcome} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5 last:border-b-0 sm:py-6">
                <span className="font-display text-xs font-bold text-eco">0{index + 1}</span>
                <span className="font-display text-lg font-semibold leading-7 tracking-[-0.025em] text-charcoal sm:text-xl">{outcome}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function ServiceFeatures({ service }: { service: ServicePageContent }) {
  if (service.slug === 'reciclaje') {
    const results = [
      { title: 'Certificados', description: 'Respaldo de entrega y disposición de materiales.', icon: 'certificate' },
      { title: 'Datos e indicadores', description: 'Cantidades y resultados de recuperación.', icon: 'chart' },
      { title: 'Registro visual', description: 'Evidencias fotográficas de la operación.', icon: 'camera' },
      { title: 'Reporte final', description: 'Resumen de resultados y oportunidades de mejora.', icon: 'report' },
    ] as const;
    return (
      <section aria-labelledby="service-features-title" className={styles.results}>
        <div className={`container-site ${styles.resultsLayout}`}>
          <div className={styles.resultsCopy}>
            <h2 id="service-features-title">Cada resultado cuenta</h2>
            <p>Documentamos la gestión realizada mediante nuestra App para que puedas conocer, revisar y respaldar los resultados de tu proyecto.</p>
            <Link href="/app-greenway" className={styles.resultsLink}>Conoce AppGreenway <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className={styles.resultsGrid}>
            {results.map((result) => (
              <li key={result.title}>
                <EvidenceIcon kind={result.icon} />
                <h3>{result.title}</h3>
                <p>{result.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  const mode = getServiceMode(service.slug);
  return (
    <section aria-labelledby="service-features-title" className="section-space bg-white">
      <div className="container-site">
        <div className="grid gap-7 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow text-petroleum">Alcance del servicio</p>
            <h2 id="service-features-title" className="mt-5 font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">{service.featureTitle}</h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-muted lg:justify-self-end">{service.featureIntroduction}</p>
        </div>

        {service.slug === 'reciclaje' ? (
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {service.featureGroups.map((item) => (
              <li key={item.title} className="grid gap-2 py-6 text-base leading-7 text-charcoal/80 md:grid-cols-[minmax(16rem,.7fr)_1.3fr] md:gap-8 md:py-7">
                <h3 className="font-display font-bold text-charcoal">{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        ) : service.solutions ? <ServiceSolutions solutions={service.solutions} /> : (
          <div className={`mt-14 grid border-t border-line ${mode === 'operational' ? 'md:grid-cols-[1.2fr_.9fr_.9fr]' : mode === 'insight' ? 'md:grid-cols-[.9fr_1.2fr_.9fr]' : 'md:grid-cols-3'}`}>
            {service.featureGroups.map((group, index) => (
              <article key={group.title} className="border-b border-line py-8 md:px-7 md:first:pl-0 md:last:pr-0">
                <p className="font-display text-xs font-bold text-eco">0{index + 1}</p>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.035em] text-charcoal">{group.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{group.description}</p>
                <ul className="mt-6 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-charcoal/80">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-eco" />{item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function EvidenceIcon({ kind }: { kind: 'certificate' | 'chart' | 'camera' | 'report' }) {
  const paths = {
    certificate: <><path d="M6 3h9l3 3v14H6z" /><path d="M15 3v4h4M9 13l2 2 4-4" /></>,
    chart: <><path d="M4 20h16M7 17v-4m5 4V9m5 8V5" /><path d="m6 9 5-4 4 2 4-4" /></>,
    camera: <><path d="M4 7h4l2-2h4l2 2h4v12H4z" /><circle cx="12" cy="13" r="3" /></>,
    report: <><path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>;
}

function ServiceSolutions({ solutions }: { solutions: NonNullable<ServicePageContent['solutions']> }) {
  return (
    <div className="mt-14 divide-y divide-line border-y border-line">
      {solutions.map((solution, index) => (
        <article key={solution.title} className="grid gap-9 py-12 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-20">
          <ReferenceMedia src={solution.mediaSrc ?? '/media/temporary/greenway-clean-energy.jpg'} alt={solution.mediaAlt ?? `Referencia visual temporal para ${solution.title}`} label={`Referencia visual 0${index + 1}`} disclaimer={solution.mediaLabel} className={`min-h-[340px] sm:min-h-[460px] ${index % 2 === 1 ? 'lg:order-2' : ''}`} imageClassName={solution.imageClassName ?? (index === 0 ? 'object-[38%_center]' : 'object-[78%_center]')} />
          <div>
            <p className="font-display text-sm font-bold text-eco">0{index + 1}</p>
            <h3 className="mt-5 font-display text-[clamp(2.1rem,4vw,3.8rem)] font-semibold leading-none tracking-[-0.05em] text-charcoal">{solution.title}</h3>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{solution.description}</p>
            {solution.details?.map((detail) => <p key={detail} className="mt-4 max-w-xl text-base leading-7 text-muted">{detail}</p>)}
            {solution.specs.length > 0 && <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7">
              {solution.specs.map((spec) => (
                <div key={spec.label} className="border-t border-line pt-4">
                  <dt className="text-xs leading-5 text-muted">{spec.label}</dt>
                  <dd className="mt-1 font-display text-xl font-semibold tracking-[-0.03em] text-charcoal sm:text-2xl">{spec.value}</dd>
                </div>
              ))}
            </dl>}
            {solution.applications.length > 0 && <>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[.14em] text-muted">Aplicaciones</p>
              <p className="mt-2 text-sm leading-6 text-charcoal/75">{solution.applications.join(' · ')}</p>
            </>}
          </div>
        </article>
      ))}
    </div>
  );
}

function SolarPartnerSection() {
  return (
    <section aria-labelledby="solar-partner-title" className="bg-petroleum py-20 text-white sm:py-24 lg:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-eco">Colaboración solar</p>
          <h2 id="solar-partner-title" className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,5vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.055em]">Más experiencia, respaldo y mejores soluciones</h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/80">Trabajamos junto a Impactal para llevar conocimiento especializado a cada proyecto solar.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Link href="/" aria-label="Ir al inicio de Greenway" className="group flex min-h-52 flex-col items-center justify-center gap-5 border border-white/25 p-7 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eco">
            <Image src="/media/logo_Greenway.png" alt="" width={120} height={120} sizes="120px" className="h-24 w-24 object-contain transition-transform group-hover:scale-105" />
            <span className="font-display text-xl font-semibold text-white">Greenway</span>
          </Link>
          <a href="https://impactal.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Ir al inicio de Impactal" className="group flex min-h-52 flex-col items-center justify-center gap-5 border border-white/25 p-7 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eco">
            <Image src="/media/logo_Impactal.png" alt="" width={120} height={120} sizes="120px" className="h-24 w-24 object-contain transition-transform group-hover:scale-105" />
            <span className="font-display text-xl font-semibold text-white">Impactal</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceProcess({ service }: { service: ServicePageContent }) {
  return (
    <section aria-labelledby="service-process-title" className="section-space bg-ivory">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow text-petroleum">Cómo trabajamos</p>
          <h2 id="service-process-title" className="mt-5 font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">Un proceso ajustado a cada operación</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Cada proyecto se planifica de forma personalizada, desde la comprensión del contexto hasta el cierre y la información disponible del servicio.</p>
        </div>
        <ol className="relative mt-14 grid gap-0 md:grid-cols-5 md:border-t md:border-line">
          {service.steps.map((step, index) => (
            <li key={step.title} className="relative border-l border-line pb-10 pl-8 last:pb-0 md:border-l-0 md:pb-0 md:pl-0 md:pr-6 md:pt-9">
              <span aria-hidden="true" className="absolute -left-[5px] top-1 size-2.5 rounded-full bg-eco md:-top-[5px] md:left-0" />
              <p className="font-display text-sm font-bold text-eco">0{index + 1}</p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.03em] text-charcoal">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServiceProof({ service }: { service: ServicePageContent }) {
  return (
    <section aria-labelledby="service-proof-title" className="section-space bg-petroleum text-white">
      <div className="container-site grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-eco">Evidencia y trazabilidad</p>
          <h2 id="service-proof-title" className="mt-5 font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em]">{service.proofTitle}</h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">{service.proofDescription}</p>
          {service.portalRelevant ? (
<ButtonLink href="/app-greenway" className="mt-9 !border-eco !bg-eco !text-white hover:!bg-forest">Conocer AppGreenway <span aria-hidden="true">→</span></ButtonLink>
          ) : null}
        </div>
        <ul className="self-end border-y border-white/20">
          {service.proofItems.map((item, index) => (
            <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/20 py-5 last:border-b-0">
              <span className="font-display text-xs font-bold text-eco">0{index + 1}</span>
              <span className="font-display text-lg font-semibold tracking-[-0.025em] text-white/90">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceApplications({ service }: { service: ServicePageContent }) {
  if (service.slug === 'reciclaje') {
    const recyclingProjects = [
      {
        title: 'Reciclaje en eventos masivos',
        description: 'Diseño de flujos, puntos limpios y orientación al público durante la operación.',
        image: '/media/temporary/greenway-hero-event.jpg',
        alt: 'Vista referencial de un evento masivo al aire libre',
      },
      {
        title: 'Gestión de residuos en producción',
        description: 'Separación de materiales y coordinación de equipos en una producción en terreno.',
        image: '/media/temporary/greenway-operations.jpg',
        alt: 'Vista referencial de una operación ambiental en terreno',
      },
      {
        title: 'Puntos limpios y clasificación',
        description: 'Infraestructura señalizada para facilitar la clasificación y el acopio de materiales.',
        image: '/media/temporary/greenway-field-assessment.jpg',
        alt: 'Vista referencial de trabajo ambiental en terreno',
      },
    ];

    return (
      <section aria-labelledby="service-applications-title" className={styles.projects}>
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 id="service-applications-title">Así llevamos el reciclaje a cada proyecto</h2>
            <p>Conoce cómo desarrollamos operaciones de reciclaje en distintos espacios y producciones.</p>
          </div>
          <div className={styles.projectGrid}>
            {recyclingProjects.map((project, index) => (
              <article key={project.title}>
                <ReferenceMedia src={project.image} alt={project.alt} label={`Referencia visual 0${index + 1}`} className="min-h-[260px] sm:min-h-[320px]" />
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
          <p className={styles.projectNote}>Imágenes y descripciones referenciales; reemplazar por registros de proyectos reales aprobados para publicación.</p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="service-applications-title" className="section-space bg-white">
      <div className="container-site grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow text-petroleum">Aplicaciones</p>
          <h2 id="service-applications-title" className="mt-5 font-display text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-none tracking-[-0.055em] text-charcoal">{service.applicationsTitle}</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{service.applicationsIntroduction}</p>
        </div>
        <ul className="grid content-end gap-px bg-line sm:grid-cols-2">
          {service.applications.map((application) => (
            <li key={application} className="flex min-h-28 items-end bg-ivory p-6 font-display text-lg font-semibold tracking-[-0.025em] text-charcoal">{application}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceRelated({ service }: { service: ServicePageContent }) {
  if (service.slug === 'reciclaje') {
    return (
      <section aria-labelledby="related-services-title" className={styles.related}>
        <div className="container-site">
          <h2 id="related-services-title">Servicios relacionados</h2>
          <div className={styles.relatedGrid}>
            <Link href="/servicios/manejo-de-residuos">
              <span>Servicio</span><h3>Manejo de residuos</h3>
              <p>Coordinamos el acopio, transporte y destino de los materiales de la operación.</p>
              <strong>Conocer servicio ↗</strong>
            </Link>
            <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera consultar por arriendo de equipamiento para mi proyecto.')}`} target="_blank" rel="noopener noreferrer">
              <span>Solución complementaria</span><h3>Arriendo de equipamiento</h3>
              <p>Consulta por infraestructura y equipos adecuados a las necesidades de tu proyecto.</p>
              <strong>Consultar disponibilidad ↗</strong>
            </a>
          </div>
        </div>
      </section>
    );
  }
  const related = service.relatedSlugs
    .map((slug) => serviceDirectory.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is (typeof serviceDirectory)[number] => Boolean(candidate));

  return (
    <section aria-labelledby="related-services-title" className="border-y border-line bg-ivory py-14 lg:py-20">
      <div className="container-site">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-petroleum">Servicios relacionados</p>
            <h2 id="related-services-title" className="mt-3 font-display text-3xl font-semibold tracking-[-0.045em] text-charcoal sm:text-4xl">Conecta esta solución con el resto de la operación.</h2>
          </div>
          <Link href="/proyectos" className="text-sm font-semibold text-charcoal underline-offset-4 hover:underline">Ver proyectos <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mt-10 grid gap-px bg-line md:grid-cols-2">
          {related.map((item) => (
            <Link key={item.slug} href={`/servicios/${item.slug}`} className="group flex min-h-44 flex-col justify-between bg-white p-6 sm:p-8">
              <span className="eyebrow text-muted">Servicio</span>
              <span>
                <span className="font-display text-2xl font-semibold tracking-[-0.035em] text-charcoal">{item.name}</span>
                <span className="mt-3 block max-w-xl text-sm leading-6 text-muted">{item.description}</span>
                <span className="mt-5 inline-flex text-sm font-semibold text-charcoal">Conocer servicio <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCta({ service }: { service: ServicePageContent }) {
  if (service.slug === 'reciclaje') {
    return (
      <section aria-labelledby="service-cta-title" className={styles.recyclingCta}>
        <div className="container-site">
          <h2 id="service-cta-title">Planifiquemos este servicio para tu proyecto.</h2>
          <p>Cuéntanos qué necesitas y prepararemos una propuesta de reciclaje adaptada a tu operación.</p>
          <div className={styles.recyclingCtaActions}>
            <ButtonLink href="/cotizar?servicio=reciclaje" className="!border-white !bg-white !text-petroleum hover:!bg-sage">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
            <ButtonLink href="/servicios" variant="secondary" className="!border-white/60 !text-white hover:!bg-white hover:!text-charcoal">Conocer otros servicios</ButtonLink>
          </div>
        </div>
      </section>
    );
  }
  if (service.slug === 'energias-renovables') {
    return (
      <section aria-labelledby="service-cta-title" className="bg-sage py-16 sm:py-20 lg:py-28">
        <div className="container-site">
          <p className="eyebrow text-charcoal/65">Próximo paso</p>
          <h2 id="service-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">Tu proyecto puede funcionar con energía solar.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/70">Cuéntanos qué necesitas y desarrollaremos una solución adaptada a tus objetivos.</p>
          <ButtonLink href="/cotizar?servicio=energias-renovables" className="mt-9">Solicitar cotización <span aria-hidden="true">→</span></ButtonLink>
        </div>
      </section>
    );
  }
  if (service.slug === 'movilidad-sostenible') {
    return (
      <section aria-labelledby="service-cta-title" className="bg-sage py-16 sm:py-20 lg:py-28">
        <div className="container-site">
          <p className="eyebrow text-charcoal/65">Próximo paso</p>
          <h2 id="service-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">Integra movilidad sostenible a tu próximo proyecto.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/70">Desarrollamos soluciones adaptadas a las características de tu evento, recinto y necesidades operativas.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/cotizar?servicio=movilidad-sostenible">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
            <ButtonLink href="/servicios" variant="secondary">Conocer otros servicios</ButtonLink>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="service-cta-title" className="bg-sage py-16 sm:py-20 lg:py-28">
      <div className="container-site">
        <p className="eyebrow text-charcoal/65">Próximo paso</p>
        <h2 id="service-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">Planifiquemos este servicio para tu proyecto.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/70">Cuéntanos el contexto y los requerimientos de la operación para preparar una propuesta de {service.eyebrow.toLocaleLowerCase('es-CL')}.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/cotizar?servicio=${service.slug}`}>Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
          <ButtonLink href="/servicios" variant="secondary">Conocer otros servicios</ButtonLink>
        </div>
      </div>
    </section>
  );
}

function getServiceMode(slug: string) {
  if (['reciclaje', 'limpieza', 'manejo-de-residuos', 'economia-circular'].includes(slug)) return 'operational';
  if (['huella-de-carbono', 'asesoria-ambiental'].includes(slug)) return 'insight';
  if (['energias-renovables', 'movilidad-sostenible'].includes(slug)) return 'infrastructure';
  return 'specialty';
}

function getServiceReference(slug: string) {
  if (slug === 'energias-renovables' || slug === 'movilidad-sostenible') return '/media/temporary/greenway-clean-energy.jpg';
  if (slug === 'huella-de-carbono' || slug === 'asesoria-ambiental' || slug === 'gestion-y-trazabilidad') return '/media/temporary/greenway-field-assessment.jpg';
  return '/media/temporary/greenway-operations.jpg';
}
