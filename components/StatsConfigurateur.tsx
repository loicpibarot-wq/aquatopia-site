'use client';

import { useEffect, useState } from 'react';
import Icone from '@/components/Icone';

export default function StatsConfigurateur() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/stats/configurateur_utilisations')
      .then((r) => r.json())
      .then((d: { valeur: number }) => setCount(d.valeur))
      .catch(() => {});
  }, []);

  if (count === null || count === 0) return null;

  return (
    <p style={{
      marginTop: 22, textAlign: 'center', color: 'var(--text-faint)', fontSize: '0.8rem',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    }}>
      <Icone nom="outil" size={13} style={{ opacity: 0.8 }} />
      Simulateur utilisé {count.toLocaleString('fr-FR')} fois
    </p>
  );
}
