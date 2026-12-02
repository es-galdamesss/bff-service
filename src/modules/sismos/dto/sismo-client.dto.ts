export type Clasificacion = 'Leve' | 'Moderado' | 'Fuerte';

export class SismoClientDto {
  fecha: string;
  hora: string;
  magnitud: number | null;
  profundidad: number | null;
  ubicacion: string;
  clasificacion: Clasificacion | null;
}
