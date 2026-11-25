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
export const FECHA_VALIDACION: string | null = null;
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
    flujos: 1,
    correosEnFlujo: 6,
    disparos: 1,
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
  titulo: 'De 10 correos sueltos a 1 flujo',
  animacion: {
    desde: datos.asIs.marketing.correos,
    hasta: datos.toBe.correosEnFlujo,
    leyendaAntes: 'correos hoy',
    leyendaDespues: 'correos en un solo flujo',
    pistaRepetir: 'Clic para repetir',
  },
  decision: {
    titulo: 'Fusionar',
    valor: datos.toBe.flujos,
    texto:
      'Los 10 correos de hoy (115 y 123–131) se ordenan en un solo flujo de 6 correos espaciados en HubSpot.',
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
    { valor: datos.toBe.flujos, texto: 'flujo único de Marketing' },
    { valor: datos.toBe.correosEnFlujo, texto: 'correos espaciados' },
    { valor: datos.toBe.disparos, texto: 'disparo: descargar el folleto o pedir asesor' },
  ] as Cifra[],
  notas:
    '≈12 min. El cambio para Marketing es ligero: los 10 correos se vuelven un solo flujo de 6, disparado al descargar el folleto o pedir asesor. Punto a validar: la coordinación con Comercial, que en las primeras 24 h contacta al prospecto. Pregunta directa: ¿algo de esto no es viable? Nota: en la radiografía Marketing aparece con 0 correos que requieren ajuste, aunque en el To Be se fusionan; aclararlo si sale.',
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
  titulo: 'Dónde viven tus correos',
  columnas: [
    {
      etapa: 'Descubrimiento',
      subtitulo: 'Marketing · 1 flujo',
      principal: true,
      momentos: [
        {
          tipo: 'P',
          equipo: 'Marketing',
          nombre: 'Flujo único de Marketing: 6 correos espaciados',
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
  /** Pasos de la mini secuencia dentro del flujo de Marketing (sin nombres ni tiempos inventados). */
  pasosFlujo: datos.toBe.correosEnFlujo,
  etiquetaPaso: 'Correo',
  leyenda: {
    principal: 'Línea continua: principal, la reciben todos',
    contexto: 'Gris: otros equipos, como contexto',
  },
  notas:
    '≈3 min. Ubica el flujo de Marketing al inicio del journey y muestra en gris lo que viene después (Comercial), para acordar que el flujo y el primer contacto del asesor no se pisen.',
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
    { nombre: 'Descubrimiento', equipos: ['Marketing'], detalle: '1 flujo', marketing: true },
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
      titulo: 'Validar las fichas',
      texto: 'Revisar en «VERSIÓN PULIDA» el flujo de 6 correos y marcar lo que no sea viable.',
    },
    {
      titulo: 'Confirmar dueños',
      texto: 'Un responsable por cada envío, sin correos huérfanos.',
    },
    {
      titulo: 'Priorizar',
      texto: 'Definir con qué cambios arrancamos y cuáles necesitan apoyo de plataforma.',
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
