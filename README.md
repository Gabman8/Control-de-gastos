# Control de gastos

Aplicación móvil para planificar un presupuesto mensual y llevar el control de los gastos desde Android, iOS o la web. Está construida con React Native, Expo y TypeScript.

## Funciones

- Define un presupuesto y consulta cuánto has gastado y cuánto te queda.
- Añade gastos con nombre, importe, categoría y fecha.
- Edita o elimina movimientos y filtra la lista por categoría.
- Conserva el presupuesto y los gastos en el dispositivo con AsyncStorage.
- Usa importes en euros y fechas en formato español.

## Requisitos

- Node.js LTS y npm.
- Expo Go para probar en un dispositivo, o un emulador Android/iOS.

## Instalación y ejecución

```bash
npm install
npm start
```

Después, escanea el código QR con Expo Go o pulsa `a` para Android, `i` para iOS o `w` para abrir la versión web.

## Comandos

```bash
npm start       # Inicia Expo
npm run android # Abre Android
npm run ios     # Abre iOS
npm run web     # Abre la versión web
npm run lint    # Revisa el código con ESLint
```

## Estructura

```text
app/          Pantallas y navegación Expo Router
components/   Formularios, resumen y movimientos
context/      Estado compartido y cálculos del presupuesto
data/         Categorías de gastos
hooks/        Persistencia local y acceso al estado
reducers/     Acciones del presupuesto y los gastos
Types/        Tipos de TypeScript
```

## Privacidad

Los datos se guardan localmente en el dispositivo. La aplicación no necesita una cuenta ni envía los movimientos a un servidor.
