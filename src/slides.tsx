import { motion } from 'framer-motion';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import {
  asIs, FECHA_PLACEHOLDER, FECHA_VALIDACION, journey, lineaDelTiempo, portada, toBe,
} from './content';
import {
  CountUp, EASE, Encabezado, IconoAncla, IconoCheck, IconoSiguiente, item, SlideFrame, Sobre, stagger,
} from './ui';

/* =============================== 1 · Portada =============================== */
/** Arco de marca: cuarto de círculo en degradado cian → turquesa, anclado a la esquina superior derecha. */
export function Arco({ r, grosor, opacidad, id }: { r: number; grosor: number; opacidad: number; id: string }) {
  const W = 1920;
  return (
    <svg className="arco" width={W} height={1080} viewBox={`0 0 ${W} 1080`} style={{ left: 0, top: 0, opacity: opacidad }} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1={W - r} y1="0" x2={W} y2={r} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00A9CE" />
          <stop offset="1" stopColor="#1DD2DD" />
        </linearGradient>
      </defs>
      <path d={`M ${W - r} 0 A ${r} ${r} 0 0 0 ${W} ${r}`} fill="none" stroke={`url(#${id})`} strokeWidth={grosor} />
    </svg>
  );
}

export function Portada() {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: EASE }}>
        <Arco id="a1" r={440} grosor={64} opacidad={0.55} />
        <Arco id="a2" r={330} grosor={18} opacidad={0.3} />
      </motion.div>
      <motion.div className="portada" variants={stagger} initial="hidden" animate="show">
        <motion.div variants={item} className="etiqueta">{portada.etiqueta}</motion.div>
        <motion.h1 variants={item}>{portada.titulo}</motion.h1>
        <motion.p variants={item} className="sub">{portada.subtitulo}</motion.p>
      </motion.div>
      <motion.div className="pie-portada" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
        {portada.pie}
      </motion.div>
    </>
  );
}

/* =============================== 2 · As Is =============================== */
export function AsIs() {
  return (
    <SlideFrame>
      <Encabezado etiqueta={asIs.etiqueta} titulo={asIs.titulo} />

      <motion.div variants={item} style={{ marginTop: 40 }}>
        <div className="fila-titulo">{asIs.filaEquipos.titulo}</div>
        <div className="fila">
          {asIs.filaEquipos.cifras.map((c, i) => (
            <div key={i} className="card stat">
              <div className="cifra"><CountUp value={c.valor} suffix={c.sufijo} delay={0.3 + i * 0.08} /></div>
              <p>{c.texto}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item} className="panel-navy panel-mkt" style={{ marginTop: 28 }}>
        <div className="fila-titulo">{asIs.filaMarketing.titulo}</div>
        <div className="fila">
          {asIs.filaMarketing.cifras.map((c, i) => (
            <div key={i} className="stat" style={{ paddingTop: 18 }}>
              <div className="cifra"><CountUp value={c.valor} suffix={c.sufijo} delay={0.55 + i * 0.08} /></div>
              <p>{c.texto}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item} className="card callout" style={{ marginTop: 'auto' }}>
        <div className="icono-circulo"><IconoCheck /></div>
        <p>{asIs.callout}</p>
      </motion.div>
    </SlideFrame>
  );
}

/* =============================== 3 · To Be =============================== */
const AREA_W = 700;
const SOBRE = 76;
const SOBRE_H = Math.round(SOBRE * 0.72);
const SUELTOS: [number, number][] = [
  [24, 14], [190, 0], [356, 42], [540, 8], [612, 96],
  [96, 114], [270, 144], [452, 122], [560, 190], [150, 200],
];

function FlujoSobres() {
  const [fase, setFase] = useState<'suelto' | 'flujo'>('suelto');
  const t = useRef<number>();
  const correr = useCallback(() => {
    window.clearTimeout(t.current);
    setFase('suelto');
    t.current = window.setTimeout(() => setFase('flujo'), 1000);
  }, []);
  useEffect(() => { correr(); return () => window.clearTimeout(t.current); }, [correr]);

  const n = toBe.animacion.hasta;
  const paso = (AREA_W - SOBRE) / (n - 1);
  const yFlujo = 80;
  const destino = (i: number) => (i < n ? i : 1 + ((i - n) % (n - 2)));
  const enFlujo = fase === 'flujo';

  return (
    <motion.div
      variants={item}
      className="panel-navy flow-panel"
      onClick={correr}
      role="img"
      aria-label={`${toBe.animacion.desde} ${toBe.animacion.leyendaAntes} → ${n} ${toBe.animacion.leyendaDespues}`}
    >
      <span className="pista">{toBe.animacion.pistaRepetir}</span>
      <div className="flow-area" style={{ marginTop: 40 }}>
        {/* Línea del flujo */}
        <motion.div
          style={{
            position: 'absolute', left: SOBRE / 2, width: AREA_W - SOBRE, top: yFlujo + SOBRE_H / 2 - 2, height: 4,
            borderRadius: 2, background: 'linear-gradient(90deg, #00A9CE, #1DD2DD)', transformOrigin: '0 50%',
          }}
          initial={false}
          animate={{ scaleX: enFlujo ? 1 : 0, opacity: enFlujo ? 1 : 0 }}
          transition={{ duration: 0.8, delay: enFlujo ? 0.7 : 0, ease: EASE }}
        />
        {/* Números 1–6 bajo cada sobre */}
        {Array.from({ length: n }, (_, i) => (
          <motion.span
            key={`n${i}`}
            style={{
              position: 'absolute', left: i * paso, width: SOBRE, top: yFlujo + SOBRE_H + 18, textAlign: 'center',
              fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.8)',
            }}
            initial={false}
            animate={{ opacity: enFlujo ? 1 : 0 }}
            transition={{ duration: 0.4, delay: enFlujo ? 1.0 + i * 0.06 : 0 }}
          >
            {i + 1}
          </motion.span>
        ))}
        {SUELTOS.map(([x, y], i) => {
          const d = destino(i);
          const sobra = i >= n;
          return (
            <motion.div
              key={i}
              style={{ position: 'absolute', left: 0, top: 0 }}
              initial={{ x, y, opacity: 1, scale: 1 }}
              animate={
                enFlujo
                  ? { x: d * paso, y: yFlujo, opacity: sobra ? 0 : 1, scale: sobra ? 0.7 : 1 }
                  : { x, y, opacity: 1, scale: 1 }
              }
              transition={{ duration: enFlujo ? 1.05 : 0.5, delay: enFlujo ? i * 0.04 : 0, ease: EASE }}
            >
              <Sobre size={SOBRE} fill={enFlujo && !sobra ? '#00A9CE' : '#A9B1BE'} stroke="#1A2340" />
            </motion.div>
          );
        })}
      </div>
      <div className="flow-numero">
        <div className="cifra">
          <CountUp value={enFlujo ? n : toBe.animacion.desde} from={toBe.animacion.desde} delay={0.1} duration={1.1} />
        </div>
        <div className="leyenda-flujo">
          <span style={{ color: '#fff', opacity: enFlujo ? 0.6 : 1, fontWeight: enFlujo ? 500 : 700 }}>{toBe.animacion.leyendaAntes}</span>
          <span style={{ color: '#1DD2DD', padding: '0 12px' }}>→</span>
          <span style={{ color: '#fff', opacity: enFlujo ? 1 : 0.6, fontWeight: enFlujo ? 700 : 500 }}>{toBe.animacion.leyendaDespues}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function ToBe() {
  return (
    <SlideFrame>
      <Encabezado etiqueta={toBe.etiqueta} titulo={toBe.titulo} />
      <div className="s3">
        <FlujoSobres />
        <div className="s3-derecha">
          <motion.div variants={item} className="panel-navy decision">
            <div className="tag">{toBe.decision.titulo}</div>
            <div className="cifra"><CountUp value={toBe.decision.valor} /></div>
            <p>{toBe.decision.texto}</p>
          </motion.div>
          {toBe.contexto.map((c) => (
            <motion.div key={c.titulo} variants={item} className="ctx">
              <div className="ico">{c.icono === 'ancla' ? <IconoAncla /> : <IconoSiguiente />}</div>
              <div>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div variants={item} className="card franja-datos">
        {toBe.franja.map((c, i) => (
          <div key={i}>
            <div className="cifra"><CountUp value={c.valor} delay={0.6 + i * 0.08} /></div>
            <p>{c.texto}</p>
          </div>
        ))}
      </motion.div>
    </SlideFrame>
  );
}

/* =============================== 4 · Línea del tiempo =============================== */
function Flecha() {
  return (
    <svg width="52" height="28" viewBox="0 0 52 28" aria-hidden="true" fill="none" stroke="#A9B1BE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 14h44M37 5l10 9-10 9" />
    </svg>
  );
}

function SecuenciaMini({ n, delay }: { n: number; delay: number }) {
  const W = 560;
  const s = 52;
  const paso = (W - s) / (n - 1);
  return (
    <div className="secuencia" aria-label={`${n} correos en secuencia`} role="img">
      <div style={{ position: 'relative', width: W, height: 84 }}>
        <motion.div
          style={{ position: 'absolute', left: s / 2, right: s / 2, top: 17, height: 4, borderRadius: 2, background: '#00A9CE', transformOrigin: '0 50%' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay, ease: EASE }}
        />
        {Array.from({ length: n }, (_, i) => (
          <motion.div
            key={i}
            style={{ position: 'absolute', left: i * paso, top: 0, width: s, textAlign: 'center' }}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: delay + 0.1 + i * 0.12, ease: EASE }}
          >
            <Sobre size={s} fill="#00A9CE" stroke="#1A2340" />
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A2340', marginTop: 8 }}>{i + 1}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function LineaDelTiempo() {
  let orden = 0;
  return (
    <SlideFrame>
      <Encabezado etiqueta={lineaDelTiempo.etiqueta} titulo={lineaDelTiempo.titulo} />
      <div className="s4">
        {lineaDelTiempo.columnas.map((col, ci) => {
          const [equipo, ...resto] = col.subtitulo.split(' · ');
          return (
            <Fragment key={col.etapa}>
              {ci > 0 && (
                <motion.div variants={item} className="flecha-col"><Flecha /></motion.div>
              )}
              <motion.div variants={item} className={`col ${col.principal ? 'col--principal' : 'col--ctx'}`}>
                <h3>{col.etapa}</h3>
                <div className="sub">
                  {col.principal ? <>{equipo}<b>{resto.join(' · ')}</b></> : col.subtitulo}
                </div>
                <div className="momentos">
                  {col.momentos.map((m) => {
                    const d = 0.55 + orden++ * 0.28;
                    return (
                      <div key={m.nombre} className={`momento momento--${m.tipo}`}>
                        <motion.div
                          className="linea"
                          initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
                          transition={{ duration: 0.6, delay: d, ease: EASE }}
                        />
                        <div className="nombre">{m.nombre}</div>
                        <div className="disparador">{m.disparador}</div>
                      </div>
                    );
                  })}
                </div>
                {col.principal && <SecuenciaMini n={lineaDelTiempo.pasosFlujo} delay={0.9} />}
              </motion.div>
            </Fragment>
          );
        })}
      </div>
      <motion.div variants={item} className="leyenda">
        <span><i style={{ background: '#00A9CE' }} />{lineaDelTiempo.leyenda.principal}</span>
        <span><i style={{ background: '#A9B1BE' }} />{lineaDelTiempo.leyenda.contexto}</span>
      </motion.div>
    </SlideFrame>
  );
}

/* =============================== 5 · Journey =============================== */
function TextoFecha({ texto }: { texto: string }) {
  const [antes, despues] = texto.split('{fecha}');
  return (
    <>
      {antes}
      {FECHA_VALIDACION
        ? <span className="fecha-definida">{FECHA_VALIDACION}</span>
        : <span className="fecha-pendiente">{FECHA_PLACEHOLDER}</span>}
      {despues}
    </>
  );
}

export function Journey() {
  return (
    <SlideFrame decor={<Arco id="a3" r={230} grosor={36} opacidad={0.22} />}>
      <Encabezado etiqueta={journey.etiqueta} titulo={journey.titulo} />
      <motion.div variants={item} className="journey">
        {journey.etapas.map((e) => (
          <div key={e.nombre} className={`etapa ${e.marketing ? 'etapa--mkt' : ''} ${e.equipos.length > 1 ? 'etapa--ancha' : ''}`}>
            <h4>{e.nombre}</h4>
            <p>
              {e.equipos.join(' · ')}
              {e.detalle && <> · <b>{e.detalle}</b></>}
            </p>
          </div>
        ))}
      </motion.div>
      <motion.h3 variants={item} className="subtitulo">{journey.subtitulo}</motion.h3>
      <div className="acuerdos" style={{ gridTemplateColumns: `repeat(${journey.acuerdos.length}, 1fr)` }}>
        {journey.acuerdos.map((a, i) => (
          <motion.div key={a.titulo} variants={item} className="card acuerdo">
            <div className="num">{String(i + 1).padStart(2, '0')}</div>
            <h3>{a.titulo}</h3>
            <p>{a.texto.includes('{fecha}') ? <TextoFecha texto={a.texto} /> : a.texto}</p>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}

export const SLIDES = [
  { Componente: Portada, oscuro: true },
  { Componente: AsIs, oscuro: false },
  { Componente: ToBe, oscuro: false },
  { Componente: LineaDelTiempo, oscuro: false },
  { Componente: Journey, oscuro: false },
];
