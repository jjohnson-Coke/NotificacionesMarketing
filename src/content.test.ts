import { describe, expect, it } from 'vitest';
import { asIs, FECHA_VALIDACION, correosMarketingHoy, datos, journey, lineaDelTiempo, toBe } from './content';

/** Expande «115 y 123–131» → [115, 123, …, 131]. */
function expandirRangoTexto(texto: string): number[] {
  const m = texto.match(/(\d+) y (\d+)–(\d+)/);
  if (!m) throw new Error(`No encontré el rango de correos en: ${texto}`);
  const [, suelto, ini, fin] = m.map(Number);
  const r = [suelto];
  for (let i = ini; i <= fin; i++) r.push(i);
  return r;
}

describe('Correos de hoy (Marketing)', () => {
  it('115 + (123 a 131) = 10 correos', () => {
    expect(correosMarketingHoy).toHaveLength(10);
    expect(new Set(correosMarketingHoy).size).toBe(10);
    expect(datos.asIs.marketing.correos).toBe(correosMarketingHoy.length);
  });

  it('los textos que citan «115 y 123–131» suman lo mismo', () => {
    const enDecision = expandirRangoTexto(toBe.decision.texto);
    const enLinea = expandirRangoTexto(lineaDelTiempo.columnas[0].momentos[0].disparador);
    expect(enDecision).toEqual(correosMarketingHoy);
    expect(enLinea).toEqual(correosMarketingHoy);
    expect(toBe.decision.texto).toContain(`Los ${correosMarketingHoy.length} correos`);
    expect(toBe.titulo).toContain(`De ${correosMarketingHoy.length} correos`);
  });
});

describe('As Is de Marketing', () => {
  const m = datos.asIs.marketing;
  it('10 correos, 0 manuales, 100 % por HubSpot', () => {
    expect(m.correos).toBe(10);
    expect(m.manuales).toBe(0);
    expect(m.porHubSpotPct).toBe(100);
  });
  it('0 manuales ↔ 100 % automáticos', () => {
    const automaticosPct = ((m.correos - m.manuales) / m.correos) * 100;
    expect(automaticosPct).toBe(m.porHubSpotPct);
  });
  it('las tarjetas muestran esas cifras', () => {
    expect(asIs.filaMarketing.cifras.map((c) => c.valor)).toEqual([10, 0, 100]);
  });
});

describe('To Be', () => {
  const t = datos.toBe;
  const listaDias = (d: number[]) => `${d.slice(0, -1).join(', ')} y ${d[d.length - 1]}`;
  it('2 flujos: Folleto (6 correos en 15 días) y Asesor (4 correos en 7 días)', () => {
    expect(t.flujos).toBe(2);
    expect(t.folleto.dias).toHaveLength(t.folleto.correos);
    expect(t.asesor.dias).toHaveLength(t.asesor.correos);
    expect(toBe.decision.texto).toContain(`Folleto (${t.folleto.correos} correos en ${t.folleto.dias.at(-1)} días)`);
    expect(toBe.decision.texto).toContain(`Asesor (${t.asesor.correos} correos en ${t.asesor.dias.at(-1)} días)`);
    expect(toBe.decision.texto).toContain(`en ${t.flujos} flujos`);
    expect(toBe.titulo).toContain(`a ${t.flujos} flujos`);
  });
  it('las etiquetas de las filas coinciden con los días', () => {
    expect(toBe.animacion.filaFolleto).toBe(`Folleto · días ${listaDias(t.folleto.dias)}`);
    expect(toBe.animacion.filaAsesor).toBe(`Asesor · días ${listaDias(t.asesor.dias)}`);
  });
  it('máximo 7 por persona = 6 del folleto + solo el último de asesor', () => {
    expect(t.correoAsesorTrasCta).toBe(t.asesor.correos);
    expect(t.maximoPorPersona).toBe(t.folleto.correos + 1);
    expect(t.maximoPorPersona).toBe(7);
    expect(toBe.animacion).toMatchObject({ desde: 10, hasta: 7 });
    expect(toBe.animacion.flecha).toContain(`correo ${t.correoAsesorTrasCta}`);
    expect(toBe.animacion.etiquetaCorreoFinal).toBe(`correo ${t.maximoPorPersona}`);
  });
  it('franja: 2 · 7 · 2', () => {
    expect(toBe.decision.valor).toBe(2);
    expect(toBe.franja.map((c) => c.valor)).toEqual([2, 7, 2]);
    expect(toBe.franja[1].texto).toContain(`(${t.folleto.correos} + 1)`);
    expect(lineaDelTiempo.secuencias.map((q) => q.correos)).toEqual([6, 4]);
  });
  it('slides 4 y 5 hablan de 2 flujos, ya no de 1', () => {
    const col = lineaDelTiempo.columnas[0];
    expect(lineaDelTiempo.titulo).toContain(`${t.flujos} flujos`);
    expect(col.subtitulo).toBe(`Marketing · ${t.flujos} flujos`);
    expect(col.momentos[0].nombre).toContain(`Folleto (${t.folleto.correos} correos) y Asesor (${t.asesor.correos} correos)`);
    expect(journey.etapas[0].detalle).toBe(`${t.flujos} flujos`);
    expect(toBe.notas).not.toContain('un solo flujo de 6');
  });
});

describe('Línea del tiempo', () => {
  const momentos = lineaDelTiempo.columnas.flatMap((c) => c.momentos);
  it('solo hay 1 momento de Marketing ([P]); los [C] no cuentan', () => {
    const principales = momentos.filter((m) => m.tipo === 'P');
    expect(principales).toHaveLength(1);
    expect(principales[0].equipo).toBe('Marketing');
    expect(momentos.filter((m) => m.tipo === 'C').every((m) => m.equipo !== 'Marketing')).toBe(true);
  });
  it('solo la primera columna es principal', () => {
    expect(lineaDelTiempo.columnas.map((c) => c.principal)).toEqual([true, false, false]);
  });
});

describe('Porcentajes As Is (4 equipos)', () => {
  const { totalCorreos, requierenAjuste, manuales } = datos.asIs;
  it('86/131 ≈ 66 %', () => {
    expect(Math.round((requierenAjuste / totalCorreos) * 100)).toBe(66);
    expect(asIs.filaEquipos.cifras[1].valor).toBe(66);
    expect(asIs.filaEquipos.cifras[1].texto).toContain(`${requierenAjuste} correos`);
  });
  it('111/131 ≈ 85 %', () => {
    expect(Math.round((manuales / totalCorreos) * 100)).toBe(85);
    expect(asIs.filaEquipos.cifras[2].valor).toBe(85);
    expect(asIs.filaEquipos.cifras[2].texto).toContain(`${manuales} correos`);
  });
  it('131 en total', () => {
    expect(asIs.filaEquipos.cifras[0].valor).toBe(131);
    expect(asIs.titulo).toContain('131 correos');
  });
});

describe('Journey', () => {
  it('7 etapas, 1 de Marketing, 4 equipos distintos', () => {
    expect(journey.etapas).toHaveLength(7);
    expect(journey.etapas.filter((e) => e.marketing)).toHaveLength(1);
    const equipos = new Set(journey.etapas.flatMap((e) => e.equipos));
    expect([...equipos].sort()).toEqual([...datos.asIs.equipos].sort());
    expect(equipos.size).toBe(4);
  });
  it('2 acuerdos (dueños y fecha) y el de fecha usa el marcador {fecha}', () => {
    expect(journey.acuerdos.map((a) => a.titulo)).toEqual(['Confirmar dueños', 'Fecha de validación']);
    expect(journey.acuerdos[1].texto).toContain('{fecha}');
    expect(FECHA_VALIDACION).toBe('9 de diciembre');
  });
});
