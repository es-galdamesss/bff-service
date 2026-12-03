import { SismoApiDto } from '../dto/sismo-api.dto.js';
import { SismosMapper } from './sismos.mapper.js';

function crearSismo(cambios: Partial<SismoApiDto> = {}): SismoApiDto {
  return {
    Fecha: '2026-12-03 14:04:12',
    Profundidad: '23',
    Magnitud: '2.9',
    RefGeografica: '48 km al O de Valparaíso',
    FechaUpdate: '2026-12-03T16:00:00.000Z',
    ...cambios,
  };
}

describe('SismosMapper', () => {
  const mapper = new SismosMapper();

  it('formatea una fecha válida en fecha y hora', () => {
    const sismo = mapper.toSismo(crearSismo());

    expect(sismo.fecha).toBe('03-12-2026');
    expect(sismo.hora).toBe('14:04');
  });

  it('deja vacía una fecha imposible', () => {
    const sismo = mapper.toSismo(
      crearSismo({ Fecha: '2026-13-99 99:99:99' }),
    );

    expect(sismo.fecha).toBe('');
    expect(sismo.hora).toBe('');
  });

  it('clasifica según los límites acordados', () => {
    expect(mapper.toSismo(crearSismo({ Magnitud: '3.9' })).clasificacion).toBe(
      'Leve',
    );
    expect(mapper.toSismo(crearSismo({ Magnitud: '4.0' })).clasificacion).toBe(
      'Moderado',
    );
    expect(mapper.toSismo(crearSismo({ Magnitud: '5.5' })).clasificacion).toBe(
      'Moderado',
    );
    expect(mapper.toSismo(crearSismo({ Magnitud: '5.6' })).clasificacion).toBe(
      'Fuerte',
    );
  });

  it('ordena de más reciente a más antiguo y deja las inválidas al final', () => {
    const data = mapper.toSismos([
      crearSismo({ Fecha: '2026-12-03 10:00:00', Magnitud: '2.0' }),
      crearSismo({ Fecha: '2026-13-99 99:99:99', Magnitud: '3.0' }),
      crearSismo({ Fecha: '2026-12-03 12:00:00', Magnitud: '2.5' }),
    ]);

    expect(data.map((sismo) => sismo.hora)).toEqual(['12:00', '10:00', '']);
  });
});
