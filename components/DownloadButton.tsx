'use client';

import type { CSSProperties, MouseEvent } from 'react';
import { suivre, sourceVisite } from '@/lib/analytics';

// Lien intelligent d'Aquatopia : il envoie vers l'App Store ou Google Play
// selon l'appareil. Une seule adresse à maintenir, côté domaine.
const LIEN_APPLI = 'https://onelink.to/4ctudp';

// Compte un clic sans retarder ni bloquer l'ouverture du lien. sendBeacon survit à la
// navigation ; à défaut, fetch avec keepalive. Aucune donnée personnelle n'est envoyée.
function compterClic(href: string) {
  const plateforme = href.includes('apps.apple.com') ? 'ios' : href.includes('play.google.com') ? 'android' : 'lien_intelligent';
  suivre('telechargement_app', { plateforme, page: window.location.pathname, source: sourceVisite() });
  try {
    if (typeof navigator !== 'undefined' && navigator.sendBeacon?.('/api/telechargements')) return;
    fetch('/api/telechargements', { method: 'POST', keepalive: true }).catch(() => {});
  } catch {
    // le comptage ne doit jamais gêner le téléchargement
  }
}

const LIEN_PLAY = 'https://play.google.com/store/apps/details?id=com.noula34.aquatopia';

// Android : ouvre l'appli sur l'écran demandé si elle est installée, sinon Google Play (repli géré
// par le navigateur). Null partout ailleurs, y compris dans les navigateurs intégrés à Facebook ou
// Instagram, qui gèrent mal ces liens : le lien habituel vers les stores est alors suivi. Sur iPhone,
// essayer d'ouvrir une appli absente affiche une erreur : l'App Store, lui, propose « Ouvrir ».
function lienAndroid(chemin: string): string | null {
  const ua = navigator.userAgent;
  if (!/Android/i.test(ua) || /; wv\)|FBAN|FBAV|Instagram/i.test(ua)) return null;
  return `intent://${chemin}#Intent;scheme=aquatopia;package=com.noula34.aquatopia;S.browser_fallback_url=${encodeURIComponent(LIEN_PLAY)};end`;
}

export default function DownloadButton({
  className,
  style,
  children,
  href = LIEN_APPLI,
  cheminAppli,
}: {
  className?: string;
  style?: CSSProperties;
  children: React.ReactNode;
  /** Par défaut le lien intelligent ; les badges des stores passent leur adresse. */
  href?: string;
  /** Écran à ouvrir dans l'appli si elle est déjà installée (Android), ex. « resultats?categorie=Vivant ». */
  cheminAppli?: string;
}) {
  const auClic = (e: MouseEvent<HTMLAnchorElement>) => {
    compterClic(href);
    const lien = cheminAppli !== undefined ? lienAndroid(cheminAppli) : null;
    if (!lien) return;
    e.preventDefault();
    window.location.href = lien;
  };
  return (
    <a href={href} target="_blank" rel="noopener" className={className} style={style} onClick={auClic}>
      {children}
    </a>
  );
}
