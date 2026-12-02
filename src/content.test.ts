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
  it('1 flujo de 6 correos con 1 disparo', () => {
    expect(datos.toBe).toEqual({ flujos: 1, correosEnFlujo: 6, disparos: 1 });
    expect(toBe.decision.valor).toBe(1);
    expect(toBe.franja.map((c) => c.valor)).toEqual([1, 6, 1]);
    expect(toBe.animacion).toMatchObject({ desde: 10, hasta: 6 });
    expect(toBe.decision.texto).toContain('flujo de 6 correos');
    expect(lineaDelTiempo.pasosFlujo).toBe(6);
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
