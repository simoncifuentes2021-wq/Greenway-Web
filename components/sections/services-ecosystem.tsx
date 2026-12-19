'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ServiceIcon } from '@/components/ui/service-icon';
import { services } from '@/data/site';
import styles from './services-ecosystem.module.css';

const wheelServices = [
  'reciclaje', 'limpieza', 'economia-circular', 'manejo-de-residuos',
  'huella-de-carbono', 'energias-renovables', 'movilidad-sostenible', 'asesoria-ambiental',
] as const;

const mediaByService: Record<string, string> = {
  reciclaje: '/media/temporary/greenway-operations.jpg',
  limpieza: '/media/temporary/greenway-operations.jpg',
  'economia-circular': '/media/temporary/greenway-operations.jpg',
  'manejo-de-residuos': '/media/temporary/greenway-operations.jpg',
  'huella-de-carbono': '/media/temporary/greenway-field-assessment.jpg',
  'energias-renovables': '/media/temporary/greenway-clean-energy.jpg',
  'movilidad-sostenible': '/media/temporary/greenway-clean-energy.jpg',
  'asesoria-ambiental': '/media/temporary/greenway-field-assessment.jpg',
};

function sectorPath(index: number) {
  const point = (degrees: number) => {
    const radians = degrees * Math.PI / 180;
    return `${50 + 48 * Math.cos(radians)} ${50 + 48 * Math.sin(radians)}`;
  };
  const start = -112.5 + index * 45;
  return `M 50 50 L ${point(start)} A 48 48 0 0 1 ${point(start + 45)} Z`;
}

export function ServicesEcosystem() {
  const [selectedSlug, setSelectedSlug] = useState<string>('reciclaje');
  const [selectionKey, setSelectionKey] = useState(0);
  const touchStart = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const activeService = services.find((service) => service.slug === selectedSlug) ?? services[0];

  function selectService(slug: string) {
    setSelectedSlug(slug);
    setSelectionKey((key) => key + 1);
  }

  function step(direction: number) {
    const index = wheelServices.indexOf(selectedSlug as (typeof wheelServices)[number]);
    selectService(wheelServices[(index + direction + wheelServices.length) % wheelServices.length]);
  }

  return (
    <section id="servicios-experiencia" aria-labelledby="ecosistema-title" className={styles.section}>
      <div className="container-site">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="ecosistema-title">Explora nuestros servicios</h2>
            <p>Sostenibilidad en acción para abordar desafíos ambientales, operacionales y sanitarios, aportando valor a nuestros clientes.</p>
          </div>
          <div className={styles.wheelColumn}>
            <div className={styles.wheel} onClickCapture={(event) => {
              if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; }
            }} onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
              if (touchStart.current === null) return;
              const distance = event.changedTouches[0]?.clientX - touchStart.current;
              touchStart.current = null;
              if (Math.abs(distance) > 55) {
                suppressClick.current = true;
                window.setTimeout(() => { suppressClick.current = false; }, 350);
                step(distance < 0 ? 1 : -1);
              }
            }} aria-label="Selecciona uno de los ocho servicios">
              <svg className={styles.wheelSurface} viewBox="0 0 100 100" aria-hidden="true">
                {wheelServices.map((slug, index) => <path key={slug} d={sectorPath(index)} className={`${styles.sector} ${slug === selectedSlug ? styles.sectorActive : ''}`} onClick={() => selectService(slug)} />)}
              </svg>
              {wheelServices.map((slug, index) => {
                const service = services.find((item) => item.slug === slug)!;
                const angle = (-90 + index * 45) * Math.PI / 180;
                return (
                  <button key={slug} type="button" className={`${styles.wheelOption} ${slug === selectedSlug ? styles.selected : ''}`} style={{ left: `${50 + 34 * Math.cos(angle)}%`, top: `${50 + 34 * Math.sin(angle)}%` }} onClick={() => selectService(slug)} aria-pressed={slug === selectedSlug} aria-controls="selected-service">
                    <ServiceIcon slug={slug} /><span>{service.name}</span>
                  </button>
                );
              })}
              <Link href="/#home-hero" className={styles.wheelCenter} aria-label="Greenway, volver al inicio"><Image src="/media/logo.png" alt="" width={2172} height={724} /></Link>
            </div>
            <div className={styles.mobileControls}>
              <button type="button" onClick={() => step(-1)} aria-label="Servicio anterior">←</button>
              <span>Desliza para explorar</span>
              <button type="button" onClick={() => step(1)} aria-label="Servicio siguiente">→</button>
            </div>
          </div>
        </div>
        <div id="selected-service" key={selectedSlug} className={styles.detail} aria-live="polite">
          <div className={styles.detailImage}><Image src={mediaByService[selectedSlug]} alt={`Imagen referencial de ${activeService.name}`} fill sizes="(max-width: 700px) 100vw, 420px" /></div>
          <div className={styles.detailCopy}>
            <span className={styles.detailLabel}>Área seleccionada</span>
            <h3>{activeService.name}</h3>
            <p>{activeService.description}</p>
            <Link href={`/servicios/${selectedSlug}`}>Conocer servicio <span aria-hidden="true">↗</span></Link>
          </div>
          {selectionKey > 0 && <span key={selectionKey} className={styles.selectionLine} aria-hidden="true" />}
        </div>
        <aside className={styles.transversal} aria-labelledby="transversal-title">
          <div className={styles.transversalIcon} aria-hidden="true"><ServiceIcon slug="gestion-y-trazabilidad" /></div>
          <div className={styles.transversalCopy}>
            <p>Capacidad transversal</p>
            <h3 id="transversal-title">Gestión y trazabilidad</h3>
            <span>Un plus que conecta los servicios con información, evidencias y reportabilidad para cada cliente.</span>
          </div>
          <Link href="/app-greenway">Conocer AppGreenway <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>
    </section>
  );
}
