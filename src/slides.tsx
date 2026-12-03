import { motion, type Variants } from 'framer-motion';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import {
  asIs, datos, FECHA_PLACEHOLDER, FECHA_VALIDACION, journey, lineaDelTiempo, portada, toBe,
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
const SOBRE = 64;
const SOBRE_H = Math.round(SOBRE * 0.72);
const PASO = (AREA_W - SOBRE) / 5;
const FILAS = { folleto: 34, asesor: 184 }; // y de los sobres de cada fila
const GRIS = '#A9B1BE';

function FilaSobres({ y, n, etiqueta, encendido, brillo }: {
  y: number; n: number; etiqueta: string; encendido: (i: number) => boolean; brillo?: (i: number) => boolean;
}) {
  return (
    <>
      <span style={{ position: 'absolute', left: 0, top: y - 34, fontSize: 20, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
        {etiqueta}
      </span>
      <div
        style={{
          position: 'absolute', left: SOBRE / 2, width: (n - 1) * PASO, top: y + SOBRE_H / 2 - 2, height: 4,
          borderRadius: 2, background: 'linear-gradient(90deg, #00A9CE, #1DD2DD)',
        }}
      />
      {Array.from({ length: n }, (_, i) => {
        const on = encendido(i);
        const glow = brillo?.(i);
        return (
          <div key={i} style={{ position: 'absolute', left: i * PASO, top: y, width: SOBRE, textAlign: 'center' }}>
            <div style={{ filter: glow ? 'drop-shadow(0 0 14px rgba(29,210,221,0.85))' : 'none', transition: 'filter .4s' }}>
              <Sobre size={SOBRE} fill={glow ? '#1DD2DD' : on ? '#00A9CE' : GRIS} stroke="#1A2340" />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6, color: on || glow ? '#fff' : 'rgba(255,255,255,0.6)', transition: 'color .35s' }}>
              {i + 1}
            </div>
          </div>
        );
      })}
    </>
  );
}

// (cast: los tipos de framer-motion 11 chocan con el atributo SVG «pathLength»)
const TRAZO = {
  off: { pathLength: 0, opacity: 0, transition: { duration: 0.2 } },
  on: { pathLength: 1, opacity: 1, transition: { duration: 0.6, ease: EASE } },
} as unknown as Variants;

function FlujoSobres() {
  const a = toBe.animacion;
  const nF = datos.toBe.folleto.correos;
  const nA = datos.toBe.asesor.correos;
  const iFinal = datos.toBe.correoAsesorTrasCta - 1;
  // paso 0: reposo · 1–6: se encienden los sobres del folleto · 7: flecha · 8: se ilumina el correo 4 de asesor
  const [paso, setPaso] = useState(0);
  const timers = useRef<number[]>([]);
  const correr = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    setPaso(0);
    const base = 700;
    const ts = Array.from({ length: nF }, (_, i) => window.setTimeout(() => setPaso(i + 1), base + i * 320));
    const tFlecha = base + nF * 320 + 150;
    ts.push(window.setTimeout(() => setPaso(nF + 1), tFlecha));
    ts.push(window.setTimeout(() => setPaso(nF + 2), tFlecha + 700));
    timers.current = ts;
  }, [nF]);
  useEffect(() => { correr(); return () => timers.current.forEach((t) => window.clearTimeout(t)); }, [correr]);

  const flecha = paso >= nF + 1;
  const final = paso >= nF + 2;
  const numero = paso === 0 ? a.desde : final ? a.hasta : Math.min(paso, nF);

  const yF = FILAS.folleto + SOBRE_H / 2;
  const yA = FILAS.asesor + SOBRE_H / 2;
  const xFinal = iFinal * PASO + SOBRE + 6;

  return (
    <motion.div
      variants={item}
      className="panel-navy flow-panel"
      onClick={correr}
      role="img"
      aria-label={`${a.leyendaAntes} → ${a.leyendaDespues}. ${a.filaFolleto}. ${a.filaAsesor}. ${a.flecha}.`}
    >
      <span className="pista">{a.pistaRepetir}</span>
      <div className="flow-area" style={{ marginTop: 40 }}>
        <FilaSobres y={FILAS.folleto} n={nF} etiqueta={a.filaFolleto} encendido={(i) => paso >= i + 1} />
        <FilaSobres
          y={FILAS.asesor} n={nA} etiqueta={a.filaAsesor}
          encendido={() => false} brillo={(i) => final && i === iFinal}
        />
        {/* Flecha curva: sobre 6 del folleto → sobre 4 de asesor */}
        <svg width={AREA_W + 40} height={300} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }} aria-hidden="true">
          <motion.path
            d={`M ${AREA_W + 2} ${yF} C ${AREA_W + 62} ${yF + 14}, ${AREA_W - 60} ${yA}, ${xFinal + 8} ${yA}`}
            fill="none" stroke="#1DD2DD" strokeWidth={3} strokeLinecap="round"
            variants={TRAZO}
            initial={false}
            animate={flecha ? 'on' : 'off'}
          />
          <motion.polygon
            points={`${xFinal},${yA} ${xFinal + 14},${yA - 8} ${xFinal + 14},${yA + 8}`}
            fill="#1DD2DD"
            initial={false}
            animate={{ opacity: flecha ? 1 : 0 }}
            transition={{ duration: 0.2, delay: flecha ? 0.5 : 0 }}
          />
        </svg>
        <motion.span
          style={{
            position: 'absolute', left: iFinal * PASO + SOBRE / 2, top: FILAS.asesor - 40, transform: 'translateX(-50%)',
            fontSize: 18, fontWeight: 800, color: '#1A2340', background: '#1DD2DD', padding: '2px 10px', borderRadius: 999, whiteSpace: 'nowrap',
          }}
          initial={false}
          animate={{ opacity: final ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        >
          {a.etiquetaCorreoFinal}
        </motion.span>
        <motion.span
          style={{ position: 'absolute', right: 0, top: 268, fontSize: 20, fontWeight: 700, color: '#1DD2DD', whiteSpace: 'nowrap' }}
          initial={false}
          animate={{ opacity: flecha ? 1 : 0 }}
          transition={{ duration: 0.4, delay: flecha ? 0.3 : 0 }}
        >
          {a.flecha}
        </motion.span>
      </div>
      <div className="flow-numero">
        <div className="cifra">
          <motion.span key={numero} style={{ display: 'inline-block' }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            {numero}
          </motion.span>
        </div>
        <div className="leyenda-flujo">
          <span style={{ color: '#fff', opacity: paso > 0 ? 0.6 : 1, fontWeight: paso > 0 ? 500 : 700 }}>{a.leyendaAntes}</span>
          <span style={{ color: '#1DD2DD', padding: '0 12px' }}>→</span>
          <span style={{ color: '#fff', opacity: paso > 0 ? 1 : 0.6, fontWeight: paso > 0 ? 700 : 500 }}>{a.leyendaDespues}</span>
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

function SecuenciaMini({ n, etiqueta, delay }: { n: number; etiqueta: string; delay: number }) {
  const s = 52;
  const paso = 100; // mismo espaciado en las dos filas
  return (
    <div className="secuencia" aria-label={`${etiqueta}: ${n} correos en secuencia`} role="img">
      <div style={{ fontSize: 20, fontWeight: 700, color: '#1A2340', marginBottom: 10 }}>{etiqueta}</div>
      <div style={{ position: 'relative', width: (n - 1) * paso + s, height: 84 }}>
        <motion.div
          style={{ position: 'absolute', left: s / 2, width: (n - 1) * paso, top: 17, height: 4, borderRadius: 2, background: '#00A9CE', transformOrigin: '0 50%' }}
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
                {col.principal && lineaDelTiempo.secuencias.map((q, qi) => (
                  <SecuenciaMini key={q.etiqueta} n={q.correos} etiqueta={q.etiqueta} delay={0.9 + qi * 0.5} />
                ))}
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
