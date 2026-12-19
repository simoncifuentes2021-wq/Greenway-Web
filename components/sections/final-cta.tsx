import Link from 'next/link';
import { whatsappNumber } from '@/data/site';
import styles from './final-cta.module.css';

export function FinalCta() {
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quiero conversar sobre un proyecto con Greenway.')}`;
  return (
    <section aria-labelledby="final-cta-title" className={styles.section}>
      <div className={`container-site ${styles.content}`}>
        <h2 id="final-cta-title" className={styles.title}>¿Qué necesitas resolver?</h2>
        <div className={styles.actions}>
          <Link href="/cotizar" data-flow-cta className={styles.primaryButton}>Cotizar servicio específico</Link>
          <a className={styles.secondaryButton} href={whatsappHref} target="_blank" rel="noopener noreferrer">Conversemos sobre tu proyecto</a>
        </div>
      </div>
    </section>
  );
}
