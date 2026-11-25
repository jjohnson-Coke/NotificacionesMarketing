import { AnimatePresence, motion, MotionConfig, type Variants } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { marca, notas, slidesNav, ui } from './content';
import { SLIDES } from './slides';
import { EASE } from './ui';

const W = 1920;
const H = 1080;
const N = SLIDES.length;
const IDLE_MS = 2500;

const leerHash = () => {
  const n = parseInt(window.location.hash.replace('#', ''), 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, 1), N) - 1 : 0;
};

const transicion: Variants = {
  enter: (d: number) => ({ x: d * 80, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: EASE } },
  exit: (d: number) => ({ x: d * -80, opacity: 0, transition: { duration: 0.45, ease: EASE } }),
};

function useEscala() {
  const [r, setR] = useState({ s: 1, x: 0, y: 0 });
  useLayoutEffect(() => {
    const f = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const s = Math.min(vw / W, vh / H);
      setR({ s, x: (vw - W * s) / 2, y: (vh - H * s) / 2 });
    };
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return r;
}

function IconoFS({ salir }: { salir: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {salir
        ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
        : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
    </svg>
  );
}

export default function App() {
  const [[index, dir], setNav] = useState<[number, number]>(() => [leerHash(), 1]);
  const [verNotas, setVerNotas] = useState(false);
  const [fs, setFs] = useState(false);
  const [idle, setIdle] = useState(false);
  const [hoverBarra, setHoverBarra] = useState(false);
  const { s, x, y } = useEscala();
  const idleT = useRef<number>();
  const touch = useRef<{ x: number; y: number } | null>(null);

  const ir = useCallback((i: number) => {
    setNav(([actual]) => {
      const dest = Math.min(Math.max(i, 0), N - 1);
      return dest === actual ? [actual, 1] : [dest, dest > actual ? 1 : -1];
    });
  }, []);
  const siguiente = useCallback(() => setNav(([i]) => (i < N - 1 ? [i + 1, 1] : [i, 1])), []);
  const anterior = useCallback(() => setNav(([i]) => (i > 0 ? [i - 1, -1] : [i, -1])), []);

  const alternarFS = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  // URL ↔ slide
  useEffect(() => { window.history.replaceState(null, '', `#${index + 1}`); }, [index]);
  useEffect(() => {
    const f = () => ir(leerHash());
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, [ir]);

  // Pantalla completa
  useEffect(() => {
    const f = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', f);
    return () => document.removeEventListener('fullscreenchange', f);
  }, []);

  // Controles que se desvanecen
  const despertar = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleT.current);
    idleT.current = window.setTimeout(() => setIdle(true), IDLE_MS);
  }, []);
  useEffect(() => {
    despertar();
    window.addEventListener('mousemove', despertar);
    return () => { window.removeEventListener('mousemove', despertar); window.clearTimeout(idleT.current); };
  }, [despertar]);

  // Teclado (incluye presentadores inalámbricos: Re Pág / Av Pág)
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowRight': case 'PageDown': siguiente(); break;
        case 'ArrowLeft': case 'PageUp': anterior(); break;
        case ' ': if (e.shiftKey) anterior(); else siguiente(); break;
        case 'Home': ir(0); break;
        case 'End': ir(N - 1); break;
        case 'f': case 'F': alternarFS(); break;
        case 'n': case 'N': setVerNotas((v) => !v); break;
        default: return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [siguiente, anterior, ir, alternarFS]);

  const { Componente, oscuro } = SLIDES[index];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`viewport ${idle && !hoverBarra ? 'is-idle' : ''}`}
        onTouchStart={(e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; }}
        onTouchEnd={(e) => {
          const t0 = touch.current; touch.current = null;
          if (!t0) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - t0.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - t0.y)) (dx < 0 ? siguiente : anterior)();
        }}
      >
        <div className="stage" style={{ transform: `translate(${x}px, ${y}px) scale(${s})` }}>
          <AnimatePresence initial={false} custom={dir}>
            <motion.section
              key={index}
              className={`slide ${oscuro ? 'slide--dark' : 'slide--light'}`}
              custom={dir}
              variants={transicion}
              initial="enter"
              animate="center"
              exit="exit"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${N}: ${slidesNav[index]}`}
            >
              <Componente />
            </motion.section>
          </AnimatePresence>

          <div className={`controles ${oscuro ? 'on-dark' : ''}`}>
            <button className="btn-fs" onClick={alternarFS} aria-label={fs ? ui.salirPantallaCompleta : ui.pantallaCompleta}>
              <IconoFS salir={fs} />
              <span className="tooltip">{fs ? ui.salirPantallaCompleta : ui.pantallaCompleta}</span>
            </button>
          </div>

          <div
            className={`progreso ${oscuro ? 'on-dark' : ''}`}
            onMouseEnter={() => setHoverBarra(true)}
            onMouseLeave={() => setHoverBarra(false)}
          >
            <div className="progreso-track">
              <motion.div
                className="progreso-fill"
                initial={false}
                animate={{ scaleX: (index + 1) / N }}
                transition={{ type: 'spring', stiffness: 140, damping: 24 }}
              />
            </div>
            <div className="controles">
              <div className="contador" aria-live="polite">{index + 1} / {N}</div>
            </div>
            <AnimatePresence>
              {hoverBarra && (
                <motion.nav
                  className="puntos"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  aria-label="Slides"
                >
                  {slidesNav.map((nombre, i) => (
                    <button
                      key={nombre}
                      className={`punto ${i === index ? 'activo' : ''}`}
                      style={{ left: `${((i + 0.5) / N) * 100}%` }}
                      onClick={() => ir(i)}
                      aria-label={`${ui.irA} ${i + 1}: ${nombre}`}
                    >
                      <span>{i + 1} · {nombre}</span>
                      <i />
                    </button>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {verNotas && (
              <motion.aside
                className="notas"
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.3, ease: EASE }}
                aria-label={ui.notasTitulo}
              >
                <h5>{ui.notasTitulo} · {index + 1} / {N}</h5>
                <p>{notas[index]}</p>
                <small>{ui.notasAyuda}</small>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

document.title = marca.tituloDocumento;
