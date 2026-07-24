# SDK (apiClient)

Este directorio contiene el SDK reutilizable `apiClient` que expone un cliente HTTP configurable y un mock integrado para desarrollo sin backend.

Cómo desactivar el mock y apuntar al backend (ejemplo en `App.tsx`):

import { configureApiClient } from './src/services/accountService';

configureApiClient({
  useMock: false,
  baseUrl: 'https://api.tubanco.com',
  timeoutMs: 15000,
});


Notas

- Mientras `useMock` sea `true`, las rutas no implementadas en el mock lanzarán un error para recordarte implementarlas.
- La ruta de cuentas simulada es `/api/accounts` y devuelve el conjunto de ejemplo usado en la UI.
- Ajusta `timeoutMs` según tu entorno (emulador vs dispositivo físico).