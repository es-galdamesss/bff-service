import { SismosService } from './sismos.service.js';

const { getSismosApi } = vi.hoisted(() => ({
  getSismosApi: vi.fn(),
}));

vi.mock('axios', () => ({
  default: { get: getSismosApi },
}));

const sismoValido = {
  Fecha: '2026-12-03 14:04:12',
  Profundidad: '23',
  Magnitud: '2.9',
  RefGeografica: '48 km al O de Valparaíso',
  FechaUpdate: '2026-12-03T16:00:00.000Z',
};

describe('SismosService', () => {
  const service = new SismosService();

  beforeEach(() => {
    getSismosApi.mockReset();
  });

  it('conserva los registros válidos y descarta los inválidos', async () => {
    getSismosApi.mockResolvedValue({ data: [sismoValido, null] } as never);

    await expect(service.getSismos()).resolves.toEqual({
      data: [sismoValido],
      fallback: false,
    });
  });

  it('activa el fallback si todos los registros son inválidos', async () => {
    getSismosApi.mockResolvedValue({ data: [null, 5] } as never);

    await expect(service.getSismos()).resolves.toEqual({
      data: [],
      fallback: true,
    });
  });

  it('activa el fallback ante un error de red', async () => {
    getSismosApi.mockRejectedValue(new Error('sin conexión'));

    await expect(service.getSismos()).resolves.toEqual({
      data: [],
      fallback: true,
    });
  });
});
