# 🎭 Escena Abierta – Sistema de Gestión Cultural

Gestión integral de participantes, actividades, inscripciones, lista de espera, pagos y comunicaciones para la Asociación Cultural “Escena Abierta”.

---

## 📝 Documentos base del proyecto

- 📋 Análisis de requisitos (historias de usuario de administración, dirección y colaboradores)
- 👤 Historias de usuario (inscripciones, control de plazas, comunicaciones, pagos)
- 🛠️ Diseño técnico y propuesta tecnológica (arquitectura full-stack, modelo de datos Prisma, flujos principales)
- ✅ Plan de Pruebas (estrategia QA, tipos de prueba, casos y criterios de aceptación)

---

## 🖼️ Capturas de pantalla principales


1. __Login__

    - Vista del formulario de acceso con email y contraseña.
   
    ![Pantalla de Login](docs/screenshots/login.png)


2. __Dashboard__

   - Resumen de módulos: participantes, actividades, inscripciones, pagos, comunicaciones.

   ![Dashboard principal](docs/screenshots/dashboard.png)

3. __Participantes__

   ![Listado de participantes](docs/screenshots/participantes-listado.png)

   ![Formulario de participante](docs/screenshots/participantes-form.png)

4. __Actividades__

   ![Listado de actividades](docs/screenshots/actividades-listado.png)

   ![Formulario de actividad](docs/screenshots/actividades-form.png)

5. __Inscripciones__

   ![Listado de inscripciones](docs/screenshots/inscripciones.png)
   

6. __Pagos__

   ![Listado de pagos](docs/screenshots/pagos.png)

7. __Comunicaciones__

   ![Listado de comunicaciones](docs/screenshots/comunicaciones.png)


---

## 🌍 Estructura del proyecto

Backend (carpetas clave):

- `backend/src/app.js`, `backend/src/server.js` – arranque del servidor Express.
- `backend/src/routes/` – rutas REST por dominio (`auth`, `participantes`, `actividades`, `inscripciones`, `pagos`, `comunicaciones`).
- `backend/src/controllers/` – controladores HTTP.
- `backend/src/services/` – lógica de negocio (inscripciones, lista de espera, pagos, etc.).
- `backend/src/middleware/` – autenticación JWT, autorización por rol, gestión de errores.
- `backend/prisma/` – `schema.prisma`, migraciones y `seed.js`.

Frontend (carpetas clave):

- `frontend/src/app.tsx` – configuración principal de rutas y layout.
- `frontend/src/context/AuthContext.tsx` – gestión de sesión y roles.
- `frontend/src/components/` – `Navbar`, `ProtectedRoute`, componentes comunes.
- `frontend/src/pages/` – vistas para Login, Dashboard, Participantes, Actividades, Inscripciones, Pagos, Comunicaciones.
- `frontend/src/test/` – tests de componentes (`Navbar`, `ProtectedRoute`) con Vitest.

---

## 🚦 Quickstart

### 🔙 Backend

```bash
cd backend
npm install
```

Preparar base de datos (SQLite con Prisma):

```bash
npm run prisma:generate
npm run prisma:migrate        # aplica migraciones
npm run db:seed              # datos de prueba (usuarios, actividades, etc.)
```

Ejecutar en desarrollo:

```bash
npm run dev
```

Tests backend (Jest):

```bash
npm test           # ejecuta todas las suites
npm run test:watch # modo watch
npm run test:coverage
```


### 🔜 Frontend

```bash
cd frontend
npm install
```

Ejecutar en desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173` (o el puerto que indique Vite).

Tests frontend (Vitest):

```bash
npm test
npm run test:watch
npm run test:coverage
```

---

## ✨ Tecnologías principales

- __Frontend__

  - React 18 + Vite
  - React Router DOM
  - Context API para autenticación y roles
  - CSS modular por páginas (`*.module.css`)

- __Backend__

  - Node.js (ESM) + Express
  - Prisma ORM + SQLite para entorno local
  - Autenticación JWT
  - Middleware de autorización por rol (`authorize`)
  - Servicios separados por dominio (participantes, actividades, inscripciones, pagos, comunicaciones)

- __Testing__

  - Backend: Jest (`backend/tests/**.test.js`)

  - Frontend: Vitest + React Testing Library (`frontend/src/test/**`)

  - Cobertura básica sobre:

    - Auth y roles.
    - Inscripciones (plazas, lista de espera, duplicidades, cancelación).
    - Navbar y ProtectedRoute (visibilidad y acceso según rol).

---

## 🧩 Funcionalidades principales

- __Participantes__
  - Alta, listado y edición de datos de participantes.

- __Actividades__
  - Gestión de actividades con aforo y estados (`BORRADOR`, `ABIERTA`, `CERRADA`, `CANCELADA`).

- __Inscripciones__

  - Registro de inscripciones por participante/actividad.
  - Control de plazas y creación de lista de espera (`EN_ESPERA`) cuando se supera el aforo.
  - Prevención de duplicidades (restricción única por participante + actividad).
  - Cancelación de inscripciones y promoción automática desde lista de espera.

- __Pagos__

  - Registro de pagos asociados a inscripciones.
  - Estados de pago (`PENDIENTE`, `REGISTRADO`, `VALIDADO`).

- __Comunicaciones__
  - Registro y consulta de comunicaciones a participantes/actividades.

- __Listados de asistencia__
  - Consulta de inscripciones confirmadas por actividad para generar listados.

- __Control de acceso por rol__

  - Roles mínimos: `ADMINISTRACION`, `DIRECCION`, `COLABORADOR`.
  - Restricción de endpoints en backend mediante JWT + middleware de rol.
  - Navegación condicionada en frontend (menú y acceso a vistas según rol).



