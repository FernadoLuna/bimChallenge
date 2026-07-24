# SDK (apiClient)

Este directorio contiene el SDK reutilizable `apiClient` que expone un cliente HTTP configurable y un mock integrado para desarrollo sin backend.

Ubicación: `sdk/apiClient.ts`

Características principales

- Modo `useMock` (por defecto: `true`) para desarrollo sin servidor.
- `defaultApiClient`: singleton con `.configure()` para cambiar `baseUrl`, `useMock` y `timeoutMs`.
- Método conveniente `getAccounts()` para obtener las cuentas.
- `fetchJson(path)` para llamadas genéricas.

Cómo desactivar el mock y apuntar al backend (ejemplo en `App.tsx`):

```ts
// Opción A: configurar desde el servicio (recomendado para mantener capa de services)
import { configureApiClient } from './src/services/accountService';

configureApiClient({
  useMock: false,
  baseUrl: 'https://api.tubanco.com',
  timeoutMs: 15000,
});

// Opción B: usar el SDK directamente
import { defaultApiClient } from '../sdk/apiClient';

defaultApiClient.configure({
  useMock: false,
  baseUrl: 'https://api.tubanco.com',
  timeoutMs: 15000,
});
```

Notas

- Mientras `useMock` sea `true`, las rutas no implementadas en el mock lanzarán un error para recordarte implementarlas.
- La ruta de cuentas simulada es `/api/accounts` y devuelve el conjunto de ejemplo usado en la UI.
- Ajusta `timeoutMs` según tu entorno (emulador vs dispositivo físico).

Pruebas rápidas

- Ejecuta la app; por defecto verás datos mock.
- Para probar el backend real, cambia `useMock` a `false` y actualiza `baseUrl`.

Si quieres, agrego un pequeño script de test o un archivo `examples/` que muestre llamadas adicionales del SDK.