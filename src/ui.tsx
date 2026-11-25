import { animate, motion, useReducedMotion, type Variants } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { marca } from './content';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Contenedor con entrada escalonada (títulos → cifras → tarjetas, en orden del DOM). */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
};

export const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/** Número que cuenta desde `from` (o desde su valor previo) hasta `value`. */
export function CountUp({ value, from = 0, delay = 0.35, duration = 1.1, suffix = '' }: {
  value: number; from?: number; delay?: number; duration?: number; suffix?: string;
}) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : from);
  const prev = useRef(from);
  useEffect(() => {
    if (reduce) { setN(value); prev.current = value; return; }
    const c = animate(prev.current, value, {
      duration, delay, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { prev.current = v; setN(Math.round(v)); },
    });
    return () => c.stop();
  }, [value, reduce, delay, duration]);
  return <>{n}{suffix}</>;
}

/** Marco de slide interna: franja superior + contenido + pie. */
export function SlideFrame({ children, decor }: { children: ReactNode; decor?: ReactNode }) {
  return (
    <>
      {decor}
      <div className="franja" />
      <motion.div className="contenido" variants={stagger} initial="hidden" animate="show">
        {children}
      </motion.div>
      <footer className="pie">
        <span>{marca.pieIzquierdo}</span>
        <span>{marca.pieDerecho}</span>
      </footer>
    </>
  );
}

export function Encabezado({ etiqueta, titulo }: { etiqueta: string; titulo: string }) {
  return (
    <>
      <motion.div variants={item} className="etiqueta">{etiqueta}</motion.div>
      <motion.h2 variants={item} className="titulo">{titulo}</motion.h2>
    </>
  );
}

/** Sobre (ícono de correo). */
export function Sobre({ size = 64, fill = '#00A9CE', stroke = '#1A2340' }: { size?: number; fill?: string; stroke?: string }) {
  const h = Math.round(size * 0.72);
  return (
    <svg width={size} height={h} viewBox="0 0 64 46" aria-hidden="true">
      <rect x="1.5" y="1.5" width="61" height="43" rx="7" fill={fill} />
      <path d="M5 7 L32 26 L59 7" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconoCheck({ size = 34, color = '#00A9CE' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconoAncla({ size = 30, color = '#5A6478' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2.5" />
      <path d="M12 7.5V21M7 11h10M4 14a8 8 0 0 0 16 0" />
    </svg>
  );
}

export function IconoSiguiente({ size = 30, color = '#5A6478' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
