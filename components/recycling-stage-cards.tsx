'use client';

import { useState } from 'react';
import styles from './recycling-detail.module.css';

type Stage = { title: string; description: string; detail: string };

export function RecyclingStageCards({ stages }: { stages: readonly Stage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.stageGrid}>
      {stages.map((stage, index) => (
        <button
          key={stage.title}
          type="button"
          className={styles.stage}
          aria-label={`${stage.title}. ${stage.description} Detalle: ${stage.detail}`}
          aria-pressed={openIndex === index}
          onClick={() => setOpenIndex((current) => current === index ? null : index)}
        >
          <span className={styles.stageInner}>
            <span className={styles.stageFront}>
              <span className={styles.stageNumber}>0{index + 1}</span>
              <span className={styles.stageTitle}>{stage.title}</span>
              <span className={styles.stageDescription}>{stage.description}</span>
              <span className={styles.stagePrompt}>Descubrir <span aria-hidden="true">↗</span></span>
            </span>
            <span className={styles.stageBack}>
              <span className={styles.stageNumber}>0{index + 1} / {stage.title}</span>
              <span className={styles.stageBackDetail}>{stage.detail}</span>
              <span className={styles.stagePrompt}>Volver <span aria-hidden="true">↗</span></span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
