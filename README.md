# FitLife - Aplicación de Fitness

Una aplicación web moderna para gimnasios que incluye un frontend en React con TypeScript y un backend en Node.js con Express.

## Características

### Frontend
- **React 18** con TypeScript
- **Vite** para desarrollo rápido
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **Responsive Design** para todos los dispositivos
- **Navegación SPA** entre páginas

### Backend
- **Node.js** con Express
- **CORS** habilitado para desarrollo
- **Helmet** para seguridad
- **Morgan** para logging
- **API REST** con endpoints para clases y membresías

## Estructura del Proyecto

```
project FitLife/
├── backend/                 # Servidor Node.js
│   ├── package.json        # Dependencias del backend
│   ├── server.js          # Servidor principal
│   └── env.example        # Variables de entorno de ejemplo
├── frontend/              # Aplicación React
│   ├── src/
│   │   ├── components/    # Componentes reutilizables
│   │   ├── pages/         # Páginas de la aplicación
│   │   ├── data/          # Datos estáticos
│   │   ├── types/         # Tipos TypeScript
│   │   └── utils/         # Utilidades
│   ├── package.json       # Dependencias del frontend
│   └── vite.config.ts     # Configuración de Vite
└── README.md              # Este archivo
```

## Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm (viene con Node.js)

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd project-FitLife
```

### 2. Instalar dependencias del backend
```bash
cd backend
npm install
```

### 3. Instalar dependencias del frontend
```bash
cd ../frontend
npm install
```

## Ejecución

### Desarrollo

#### Backend
```bash
cd backend
npm run dev
```
El servidor se ejecutará en `http://localhost:3001`

#### Frontend
```bash
cd frontend
npm run dev
```
La aplicación se ejecutará en `http://localhost:5173`

### Producción

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Páginas Disponibles

### Inicio
- Hero section con llamada a la acción
- Sección de clases destacadas
- Sección de membresías

###  Nosotros
- Información sobre el gimnasio
- Misión y valores
- Características principales

### Horarios
- Horario completo de clases
- Información de instructores
- Duración de cada clase

### Contacto
- Formulario de contacto
- Información de contacto
- Horarios de atención

## API Endpoints

### Clases
- `GET /api/classes` - Obtener todas las clases

### Membresías
- `GET /api/memberships` - Obtener todas las membresías

### Información del Gimnasio
- `GET /api/gym-info` - Información general del gimnasio

## Tecnologías Utilizadas

### Frontend
- **React 18.3.1** - Biblioteca de UI
- **TypeScript 5.5.3** - Tipado estático
- **Vite 5.4.2** - Herramienta de construcción
- **Tailwind CSS 3.4.1** - Framework de CSS
- **Framer Motion 11.0.8** - Animaciones
- **Lucide React 0.344.0** - Iconos
- **React Intersection Observer 9.8.1** - Observador de intersección

### Backend
- **Express 4.18.2** - Framework web
- **CORS 2.8.5** - Middleware de CORS
- **Helmet 7.1.0** - Seguridad HTTP
- **Morgan 1.10.0** - Logger HTTP
- **dotenv 16.3.1** - Variables de entorno
- **Nodemon 3.0.2** - Auto-reload en desarrollo

## Scripts Disponibles

### Backend
- `npm start` - Ejecutar en producción
- `npm run dev` - Ejecutar en desarrollo con auto-reload

### Frontend
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa de producción
- `npm run lint` - Ejecutar linter

## Características Destacadas

### Animaciones
- Transiciones suaves entre páginas
- Efectos de hover interactivos
- Animaciones de entrada escalonadas
- Iconos animados

### Responsive Design
- Diseño adaptativo para móviles, tablets y desktop
- Navegación móvil con menú hamburguesa
- Grids responsivos para contenido

### UX/UI
- Interfaz moderna y limpia
- Colores consistentes con la marca
- Tipografía legible y jerárquica
- Componentes reutilizables

##  Próximas Características

- [ ] Sistema de autenticación
- [ ] Base de datos (MySQL/PostgreSQL)
- [ ] Panel de administración
- [ ] Sistema de reservas
- [ ] Pagos en línea
- [ ] Notificaciones push
- [ ] App móvil (React Native)

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Equipo

- **Desarrollador Principal** - FitLife Team
- **Diseño UI/UX** - FitLife Design Team

## Soporte

Si tienes alguna pregunta o necesitas ayuda, no dudes en contactarnos:

- **Email**: gilbertoglez1999@hotmail.com


**¡Gracias por usar FitLife! 💪**
