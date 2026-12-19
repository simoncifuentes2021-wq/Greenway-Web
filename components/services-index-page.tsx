import Image from 'next/image';
import Link from 'next/link';
import { ServicesEcosystem } from '@/components/sections/services-ecosystem';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ButtonLink } from '@/components/ui/button-link';
import { whatsappNumber } from '@/data/site';
import styles from './services-index-page.module.css';

const environments = [
  { title: 'Eventos', image: '/media/temporary/greenway-hero-event.jpg', position: 'center 55%' },
  { title: 'Empresas', image: '/media/temporary/greenway-operations.jpg', position: 'center 50%' },
  { title: 'Instituciones', image: '/media/temporary/greenway-field-assessment.jpg', position: 'center 50%' },
] as const;

const steps = [
  { title: 'Entendemos el proyecto', description: 'Conocemos sus necesidades y objetivos.' },
  { title: 'Diseñamos la solución', description: 'Definimos el alcance y la estructura de trabajo.' },
  { title: 'Implementamos y hacemos seguimiento', description: 'Acompañamos el desarrollo de cada proyecto.' },
] as const;

export function ServicesIndexPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="internal-hero services-hero pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36" style={{ backgroundImage: "linear-gradient(90deg, rgba(4,41,39,.78), rgba(6,75,73,.48)), url('/media/temporary/greenway-operations.jpg')", backgroundSize: 'cover', backgroundPosition: 'center 48%' }}>
          <div className="container-site">
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
              <h1 className="display-title max-w-5xl">Soluciones conectadas para cada operación.</h1>
              <div className="max-w-xl lg:justify-self-end">
                <p className="text-lg leading-8 text-white/80">Explora nuestras áreas de especialidad y encuentra el servicio ideal para tu proyecto.</p>
                <ButtonLink href="/cotizar" className="mt-8 !border-eco !bg-eco !text-white hover:!bg-forest">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <ServicesEcosystem />

        <section aria-labelledby="environments-title" className={styles.environments}>
          <div className="container-site">
            <h2 id="environments-title">Soluciones para distintos entornos</h2>
            <div className={styles.cards}>
              {environments.map(({ title, image, position }) => (
                <Link key={title} href="/#projects-title" className={styles.card} aria-label={`Explorar proyectos en ${title.toLowerCase()}`}>
                  <Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectPosition: position }} />
                  <span className={styles.photoNote}>Fotografía referencial</span>
                  <span className={styles.cardLabel}>{title}<span aria-hidden="true">↗</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="steps-title" className={styles.process}>
          <div className="container-site">
            <h2 id="steps-title">De la planificación a la acción</h2>
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber}>0{index + 1}</span>
                  <span className={styles.stepMarker} aria-hidden="true">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="services-app-title" className={styles.appSection}>
          <div className={`container-site ${styles.appLayout}`}>
            <div className={styles.appCopy}>
              <h2 id="services-app-title">Servicio con información a tu alcance.</h2>
              <p>AppGreenway permite a nuestros clientes acceder a información en tiempo real sobre la gestión realizada, consultar indicadores y revisar reportes de manera fácil desde el computador o celular.</p>
              <Link href="/app-greenway" className={styles.appLink}>Conoce AppGreenway <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.appVisual}>
              <div className={styles.appDesktop}><Image src="/media/computador.png" alt="Visualización referencial de AppGreenway en computador" fill sizes="(max-width: 800px) 90vw, 48vw" /></div>
              <div className={styles.appPhone}><Image src="/media/Celular.png" alt="Visualización referencial de AppGreenway en celular" fill sizes="(max-width: 800px) 30vw, 14vw" /></div>
              <span>Interfaz referencial</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="services-cta-title" className={styles.cta}>
          <div className="container-site">
            <h2 id="services-cta-title">¿Tienes un proyecto en mente? ¿O necesitas combinar varios servicios?</h2>
            <p>Conversemos y encontremos la solución adecuada.</p>
            <div className={styles.ctaActions}>
              <Link href="/cotizar" className={styles.ctaPrimary}>Cotizar servicio <span aria-hidden="true">→</span></Link>
              <a className={styles.ctaSecondary} href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">Conversemos sobre tu proyecto <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
