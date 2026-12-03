# Sismos Chile — BFF

Servicio Backend for Frontend desarrollado con NestJS y TypeScript. Consume la API pública de sismos de Gael Cloud, transforma los datos con DTOs y un Mapper, y entrega al frontend una respuesta simple y controlada.

## Integrantes

| Nombre | Rol USM | Correo |
|---|---|---|
| Esteban Galdames | 202329804-2 | egaldames@usm.cl |
| Fernando Neira | 202329829-8 | fneirab@usm.cl |

## Tecnologías

- NestJS + TypeScript
- Axios
- Dayjs

## Requisitos

- Node.js 22.12 o superior
- pnpm

## Ejecución de ambos proyectos

El proyecto se compone de dos repositorios independientes: `bff-service` y `frontend-client`. Clónalos en una misma carpeta contenedora para que queden como carpetas hermanas. Primero se levanta el BFF y luego el frontend.

### 1. BFF

```bash
cd bff-service
pnpm install
pnpm start:dev
```

El BFF queda disponible en:

```text
http://localhost:3000
```

### 2. Frontend

En otra terminal:

```bash
cd frontend-client
pnpm install
pnpm dev
```

La aplicación queda disponible en:

```text
http://localhost:5173
```

El frontend usa un proxy de Vite para enviar `/api` a `http://localhost:3000`. Si el puerto del BFF cambia, también debe actualizarse en `frontend-client/vite.config.js`.

## Endpoint

```text
GET http://localhost:3000/api/sismos
```

Respuesta normal:

```json
{
  "data": [
    {
      "fecha": "02-12-2026",
      "hora": "15:59",
      "magnitud": 2.6,
      "profundidad": 108,
      "ubicacion": "47 km al NE de Calama",
      "clasificacion": "Leve"
    }
  ],
  "fallback": false
}
```

Respuesta degradada:

```json
{
  "data": [],
  "fallback": true
}
```

- `fallback: false`: la API externa respondió correctamente. `data` puede venir vacío si no hay sismos.
- `fallback: true`: hubo error de red, timeout, respuesta 5xx o un formato inesperado.
- Los elementos inválidos de la respuesta externa se descartan; si no queda ninguno, se activa el fallback.
- El servicio usa un timeout de 5 segundos y no lanza la excepción al controller.

## Transformaciones

| Dato externo | DTO cliente | Regla |
|---|---|---|
| `Fecha` | `fecha`, `hora` | Formato `DD-MM-YYYY` y `HH:mm` con Dayjs. |
| `Magnitud` | `magnitud` | Conversión a número. |
| `Profundidad` | `profundidad` | Conversión a número. |
| `RefGeografica` | `ubicacion` | Se conserva el texto. |
| `Magnitud` | `clasificacion` | Leve `< 4.0`; Moderado `4.0–5.5`; Fuerte `> 5.5`. |
| `FechaUpdate` | — | Se omite. |

El controller ordena los registros por `Fecha` de más reciente a más antiguo antes de transformarlos.

## Estructura

```text
src/modules/sismos/
├── dto/
│   ├── sismo-api.dto.ts
│   └── sismo-client.dto.ts
├── mapper/
│   └── sismos.mapper.ts
├── sismos.controller.ts
├── sismos.service.ts
└── sismos.module.ts
```

## Scripts

```bash
pnpm start:dev   # desarrollo con recarga automática
pnpm build       # compilación
pnpm start:prod  # ejecución del build
```

## API externa

```text
https://api.gael.cloud/general/public/sismos
```

El frontend no consulta esta API directamente; solo consume el endpoint `/api/sismos` del BFF.
