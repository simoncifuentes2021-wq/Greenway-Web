import Link from 'next/link';
import { Logo } from '@/components/logo';
import { whatsappNumber } from '@/data/site';
import styles from './site-footer.module.css';

const footerServices = [
  { slug: 'reciclaje', label: 'Reciclaje' },
  { slug: 'economia-circular', label: 'Economía circular' },
  { slug: 'manejo-de-residuos', label: 'Gestión de residuos' },
  { slug: 'limpieza', label: 'Limpieza' },
  { slug: 'huella-de-carbono', label: 'Huella de carbono' },
  { slug: 'energias-renovables', label: 'Energías renovables' },
  { slug: 'movilidad-sostenible', label: 'Movilidad sostenible' },
  { slug: 'asesoria-ambiental', label: 'Asesoría ambiental' },
];

export function SiteFooter() {
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quiero conversar sobre un proyecto con Greenway.')}`;
  return (
    <footer className={styles.footer}>
      <div className="container-site">
        <div className={styles.main}>
          <div className={styles.brand}>
            <Logo light />
            <span>CREATE SOLUTIONS.</span>
          </div>
          <nav aria-label="Navegación del pie de página" className={styles.navigation}>
            <h2>Navegación</h2>
            <ul>
              <li><Link href="/">Inicio</Link></li>
              <li><Link href="/nosotros">Nosotros</Link></li>
              <li><Link href="/servicios">Servicios</Link></li>
              <li><Link href="/proyectos">Proyectos</Link></li>
              <li><Link href="/cotizar">Contacto</Link></li>
            </ul>
          </nav>
          <nav aria-label="Servicios de Greenway" className={styles.services}>
            <h2>Servicios</h2>
            <ul>{footerServices.map((service) => (
              <li key={service.slug}><Link href={`/servicios/${service.slug}`}>{service.label}</Link></li>
            ))}</ul>
          </nav>
          <div className={styles.contact}>
            <h2>Conversemos</h2>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp +56 9 6125 3554</a>
            <span>Correo por confirmar</span>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Greenway. Todos los derechos reservados.</span>
          <span>Chile</span>
        </div>
      </div>
    </footer>
  );
}
