import React from 'react';
import styles from './MedicineBg.css';

const cards = [
  { cls: 'p1', content: 'pill', color: '#1a3a5c' },
  { cls: 'p2', content: 'blister', color: '#1e4d2b' },
  { cls: 'p3', content: 'bottle', color: '#4a1a0a' },
  { cls: 'p4', content: 'pill', color: '#2a1a4a', pillColor: 'rgba(200,150,255,0.25)' },
  { cls: 'p5', content: 'syringe', color: '#0f3a2a' },
  { cls: 'p6', content: 'blister', color: '#3a2a0a', pillColor: 'rgba(255,200,100,0.25)' },
  { cls: 'p7', content: 'bottle', color: '#1a0a2a', bottleColor: 'rgba(150,200,255,0.12)' },
  { cls: 'p8', content: 'pill', color: '#0a1f3a', pillColor: 'rgba(255,160,120,0.25)' },
];

function Pill({ color = 'rgba(255,255,255,0.18)' }) {
  return (
    <div className={styles.pill}>
      <div className={styles.pillTop} style={{ background: color }} />
      <div className={styles.pillBot} style={{ background: color.replace('0.18', '0.08').replace('0.25', '0.1') }} />
    </div>
  );
}

function Blister({ color = 'rgba(200,220,255,0.22)' }) {
  return (
    <div className={styles.blister}>
      {[...Array(6)].map((_, i) => (
        <div key={i} className={styles.blisterPill} style={{ background: color }} />
      ))}
    </div>
  );
}

function Bottle({ color = 'rgba(255,255,255,0.1)' }) {
  return <div className={styles.bottle} style={{ background: color }} />;
}

function Syringe() {
  return <div className={styles.syringe} />;
}

function CardContent({ type, pillColor, bottleColor }) {
  if (type === 'pill') return <Pill color={pillColor} />;
  if (type === 'blister') return <Blister color={pillColor} />;
  if (type === 'bottle') return <Bottle color={bottleColor} />;
  if (type === 'syringe') return <Syringe />;
  return null;
}

export default function MedicineBg() {
  return (
    <div className={styles.bgGrid} aria-hidden="true">
      {cards.map((card, i) => (
        <div
          key={i}
          className={styles.card}
          style={{ background: `linear-gradient(135deg, ${card.color} 0%, ${card.color}88 100%)` }}
        >
          <CardContent type={card.content} pillColor={card.pillColor} bottleColor={card.bottleColor} />
        </div>
      ))}
    </div>
  );
}