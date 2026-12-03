/**
 * CONTENIDO DE LA PRESENTACIÓN
 * ---------------------------------------------------------------
 * Todo lo que se lee en pantalla vive aquí: textos, cifras y notas.
 * Edita este archivo sin tocar los componentes.
 *
 * Convenciones:
 *  - Porcentajes: número + espacio duro + «%» (usa la constante PCT).
 *  - Comillas latinas «».
 *  - El texto de [fecha] se controla con FECHA_VALIDACION.
 */

/** Espacio duro + % (evita que el «%» se quede solo en otra línea). */
export const PCT = ' %';

/**
 * Fecha límite de validación.
 * Déjala en `null` mientras no se defina: en pantalla se verá «[fecha]» resaltado en violeta.
 * Ejemplo: export const FECHA_VALIDACION: string | null = '12 de diciembre';
 */
export const FECHA_VALIDACION: string | null = '9 de diciembre';
export const FECHA_PLACEHOLDER = '[fecha]';

export const marca = {
  pieIzquierdo: 'TEC360 · Experiencia de Aprendedores',
  pieDerecho: 'VPAF · Aprendizaje para el Futuro',
  tituloDocumento: 'Radiografía de correos · TEC360',
};

/** Una cifra con contador animado. */
export interface Cifra {
  valor: number;
  sufijo?: string;
  texto: string;
}

/* ---------------------------------------------------------------
 * Datos base (fuente de verdad para las cifras y los tests)
 * ------------------------------------------------------------- */

/** Identificadores de los correos de Marketing que existen hoy. */
export const correosMarketingHoy: number[] = [115, 123, 124, 125, 126, 127, 128, 129, 130, 131];

export const datos = {
  asIs: {
    totalCorreos: 131,
    requierenAjuste: 86,
    manuales: 111,
    equipos: ['Marketing', 'Comercial', 'Vivencia', 'Normatividad'],
    marketing: {
      correos: 10,
      manuales: 0,
      porHubSpotPct: 100,
    },
  },
  toBe: {
    flujos: 2,
    folleto: { correos: 6, dias: [1, 2, 4, 7, 10, 15] },
    asesor: { correos: 4, dias: [1, 2, 4, 7] },
    /** Desde el CTA de un correo del folleto solo llega el último correo del flujo de asesor. */
    correoAsesorTrasCta: 4,
    maximoPorPersona: 7,
    salidas: 2,
  },
};

/* ---------------------------------------------------------------
 * Slides
 * ------------------------------------------------------------- */

export const portada = {
  nav: 'Portada',
  etiqueta: 'SESIÓN DE ALINEACIÓN · MARKETING',
  titulo: 'Estrategia de notificaciones',
  subtitulo: 'De lo que hoy recibe el aprendedor a lo que va a vivir: qué cambia para Marketing.',
  pie: 'Journeys y Experiencia · VPAF · Noviembre 2026',
  notas:
    'Bienvenida. Objetivo de la sesión (30 min): ver juntos qué cambia para Marketing entre lo que hoy recibe el aprendedor (As Is) y lo que va a vivir (To Be). Venimos a validar, no a imponer.',
};

export const asIs = {
  nav: 'Lo que vimos',
  etiqueta: '1 · LO QUE VIMOS (AS IS)',
  titulo: 'Revisamos el 100 %: 131 correos',
  filaEquipos: {
    titulo: 'Los 4 equipos',
    cifras: [
      { valor: datos.asIs.totalCorreos, texto: 'correos de Marketing, Comercial, Vivencia y Normatividad' },
      { valor: 66, sufijo: PCT, texto: 'requieren algún ajuste (86 correos)' },
      { valor: 85, sufijo: PCT, texto: 'se envían a mano (111 correos)' },
    ] as Cifra[],
  },
  filaMarketing: {
    titulo: 'En Marketing',
    cifras: [
      { valor: datos.asIs.marketing.correos, texto: 'correos registrados' },
      { valor: datos.asIs.marketing.manuales, texto: 'se envían a mano' },
      { valor: datos.asIs.marketing.porHubSpotPct, sufijo: PCT, texto: 'salen por HubSpot' },
    ] as Cifra[],
  },
  callout: 'Tus correos ya están automatizados: el ajuste es de orden y de ritmo, no de operación.',
  notas:
    '≈5 min. Revisamos el 100 % de las comunicaciones de los 4 equipos: 131 correos. 2 de cada 3 requieren algún ajuste y casi todo sale a mano. Marketing es la excepción: sus 10 correos salen automáticos por HubSpot. Ejemplo del problema de fondo: hoy un aprendedor puede recibir tres «bienvenidas» de remitentes distintos antes de empezar. No es culpa de nadie: nadie veía el journey completo.',
};

export const toBe = {
  nav: 'Antes → después',
  etiqueta: '2 · ANTES → DESPUÉS (TO BE)',
  titulo: 'De 10 correos sueltos a 2 flujos ordenados',
  animacion: {
    desde: datos.asIs.marketing.correos,
    hasta: datos.toBe.maximoPorPersona,
    leyendaAntes: '10 correos hoy',
    leyendaDespues: 'máximo 7 por persona dentro de los flujos',
    filaFolleto: 'Folleto · días 1, 2, 4, 7, 10 y 15',
    filaAsesor: 'Asesor · días 1, 2, 4 y 7',
    flecha: 'CTA del folleto → solo el correo 4',
    /** Etiqueta que aparece sobre el correo 4 de asesor cuando se ilumina. */
    etiquetaCorreoFinal: 'correo 7',
    pistaRepetir: 'Clic para repetir',
  },
  decision: {
    titulo: 'Rediseñar',
    valor: datos.toBe.flujos,
    texto:
      'Los 10 correos de hoy (115 y 123–131) se ordenan en 2 flujos con reglas de salida en HubSpot: Folleto (6 correos en 15 días) y Asesor (4 correos en 7 días). Ya no corren en paralelo ni repiten asuntos.',
  },
  contexto: [
    {
      icono: 'ancla' as const,
      titulo: 'Se mantiene',
      texto: 'El canal (HubSpot) y el dueño (Marketing). Cambia la secuencia, no la herramienta.',
    },
    {
      icono: 'siguiente' as const,
      titulo: 'Lo que sigue',
      texto:
        'En las primeras 24 h Comercial se presenta como asesor por WhatsApp o llamada: tu flujo y ese contacto no deben pisarse.',
    },
  ],
  franja: [
    { valor: datos.toBe.flujos, texto: 'flujos con reglas de salida: Folleto y Asesor' },
    { valor: datos.toBe.maximoPorPersona, texto: 'correos máximo dentro de los flujos (6 + 1)' },
    {
      valor: datos.toBe.salidas,
      texto:
        'salidas: desde el correo del folleto → solo el correo 4 de asesor · por fuera → el flujo de asesor desde el correo 1',
    },
  ] as Cifra[],
  notas:
    '≈12 min. El cambio para Marketing es ligero: los 10 correos se ordenan en 2 flujos: Folleto (6 correos), al descargar el folleto, y Asesor (4 correos), al pedir asesor. Punto a validar: la coordinación con Comercial, que en las primeras 24 h contacta al prospecto. Pregunta directa: ¿algo de esto no es viable? Nota: en la radiografía Marketing aparece con 0 correos que requieren ajuste, aunque en el To Be se fusionan; aclararlo si sale. Ya no es un solo flujo: son 2, con reglas de salida. Si la persona pide asesor desde el CTA de un correo del folleto, sale y solo le llega el último correo del flujo de asesor, así que nunca pasa de 7. Solo si lo pide por fuera, en el sitio u otro canal, el flujo de asesor empieza desde el correo 1.',
};

/** [P] principal · [C] contexto (otro equipo). */
export type TipoMomento = 'P' | 'C';

export interface Momento {
  tipo: TipoMomento;
  equipo: string;
  nombre: string;
  disparador: string;
}

export interface Columna {
  etapa: string;
  subtitulo: string;
  principal: boolean;
  momentos: Momento[];
}

export const lineaDelTiempo = {
  nav: 'Tu línea del tiempo',
  etiqueta: '3 · TU LÍNEA DEL TIEMPO',
  titulo: 'Tus correos se mantienen en 2 flujos',
  columnas: [
    {
      etapa: 'Descubrimiento',
      subtitulo: 'Marketing · 2 flujos',
      principal: true,
      momentos: [
        {
          tipo: 'P',
          equipo: 'Marketing',
          nombre: '2 flujos de Marketing: Folleto (6 correos) y Asesor (4 correos)',
          disparador: 'al descargar el folleto o pedir asesor (hoy correos 115 y 123–131)',
        },
      ],
    },
    {
      etapa: 'Exploración',
      subtitulo: 'Comercial · lo que sigue',
      principal: false,
      momentos: [
        {
          tipo: 'C',
          equipo: 'Comercial',
          nombre: 'Presentación del asesor',
          disparador: 'primeras 24 h, por WhatsApp o llamada',
        },
        {
          tipo: 'C',
          equipo: 'Comercial',
          nombre: 'Carta de venta',
          disparador: 'al registrar interés en un programa',
        },
      ],
    },
    {
      etapa: 'Definición',
      subtitulo: 'Comercial · lo que sigue',
      principal: false,
      momentos: [
        {
          tipo: 'C',
          equipo: 'Comercial',
          nombre: 'Confirmación de inscripción y pago',
          disparador: 'al registrarse el pago',
        },
      ],
    },
  ] as Columna[],
  /** Mini secuencias dentro de la columna de Marketing (mismos datos que la slide To Be). */
  secuencias: [
    { etiqueta: 'Folleto', correos: datos.toBe.folleto.correos },
    { etiqueta: 'Asesor', correos: datos.toBe.asesor.correos },
  ],
  leyenda: {
    principal: 'Línea continua: principal, la reciben todos',
    contexto: 'Gris: otros equipos, como contexto',
  },
  notas:
    '≈3 min. Ubica los 2 flujos de Marketing al inicio del journey y muestra en gris lo que viene después (Comercial), para acordar que los flujos y el primer contacto del asesor no se pisen.',
};

export interface Etapa {
  nombre: string;
  equipos: string[];
  detalle?: string;
  marketing: boolean;
}

export const journey = {
  nav: 'Tu tramo del journey',
  etiqueta: '4 · TU TRAMO DEL JOURNEY',
  titulo: 'Un solo journey, cuatro equipos',
  etapas: [
    { nombre: 'Descubrimiento', equipos: ['Marketing'], detalle: '2 flujos', marketing: true },
    { nombre: 'Exploración', equipos: ['Comercial'], marketing: false },
    { nombre: 'Definición', equipos: ['Comercial'], marketing: false },
    { nombre: 'Vivencia de propuesta de valor', equipos: ['Vivencia', 'Normatividad'], marketing: false },
    { nombre: 'Certificación PIDA', equipos: ['Normatividad'], marketing: false },
    { nombre: 'Cierre y reconocimiento', equipos: ['Normatividad'], marketing: false },
    { nombre: 'Continuidad', equipos: ['Vivencia'], marketing: false },
  ] as Etapa[],
  subtitulo: 'Lo que necesitamos de Marketing',
  acuerdos: [
    {
      titulo: 'Confirmar dueños',
      texto: 'Un responsable por cada envío, sin correos huérfanos.',
    },
    {
      titulo: 'Fecha de validación',
      /** «{fecha}» se reemplaza por FECHA_VALIDACION (o por [fecha] resaltado). */
      texto: 'Respuesta del equipo a más tardar el {fecha}.',
    },
  ],
  notas:
    '≈10 min. Marketing abre el journey: es la primera impresión del Tec. Cerrar con los acuerdos y una fecha de validación.',
};

export const slidesNav = [portada.nav, asIs.nav, toBe.nav, lineaDelTiempo.nav, journey.nav];
export const notas = [portada.notas, asIs.notas, toBe.notas, lineaDelTiempo.notas, journey.notas];

export const ui = {
  pantallaCompleta: 'Pantalla completa',
  salirPantallaCompleta: 'Salir de pantalla completa',
  notasTitulo: 'Notas del presentador',
  notasAyuda: 'N para ocultar · ← → para navegar · F pantalla completa',
  irA: 'Ir a',
};
