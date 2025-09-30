import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas de ejemplo
app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a FitLife API',
    version: '1.0.0',
    status: 'Activo'
  });
});

// Rutas para clases
app.get('/api/classes', (req, res) => {
  const classes = [
    {
      id: 1,
      name: 'Yoga Matutino',
      instructor: 'Ana García',
      duration: 60,
      difficulty: 'Principiante',
      schedule: '08:00',
      capacity: 20,
      description: 'Clase de yoga suave para comenzar el día con energía'
    },
    {
      id: 2,
      name: 'CrossFit Intenso',
      instructor: 'Carlos López',
      duration: 45,
      difficulty: 'Avanzado',
      schedule: '19:00',
      capacity: 15,
      description: 'Entrenamiento de alta intensidad para todos los niveles'
    },
    {
      id: 3,
      name: 'Pilates',
      instructor: 'María Rodríguez',
      duration: 50,
      difficulty: 'Intermedio',
      schedule: '18:00',
      capacity: 12,
      description: 'Fortalecimiento del core y flexibilidad'
    }
  ];
  
  res.json(classes);
});

// Rutas para membresías
app.get('/api/memberships', (req, res) => {
  const memberships = [
    {
      id: 1,
      name: 'Básica',
      price: 29.99,
      duration: '1 mes',
      features: [
        'Acceso a gimnasio',
        'Clases grupales básicas',
        'Vestuarios'
      ],
      popular: false
    },
    {
      id: 2,
      name: 'Premium',
      price: 49.99,
      duration: '1 mes',
      features: [
        'Acceso completo al gimnasio',
        'Todas las clases grupales',
        'Acceso a piscina',
        'Entrenador personal (2 sesiones)',
        'Vestuarios premium'
      ],
      popular: true
    },
    {
      id: 3,
      name: 'VIP',
      price: 79.99,
      duration: '1 mes',
      features: [
        'Acceso ilimitado',
        'Todas las clases',
        'Piscina y spa',
        'Entrenador personal (5 sesiones)',
        'Vestuarios VIP',
        'Nutricionista incluido'
      ],
      popular: false
    }
  ];
  
  res.json(memberships);
});

// Ruta para obtener información del gimnasio
app.get('/api/gym-info', (req, res) => {
  res.json({
    name: 'FitLife Gym',
    address: 'Calle Fitness 123, Ciudad',
    phone: '+34 123 456 789',
    email: 'info@fitlife.com',
    hours: {
      weekdays: '06:00 - 22:00',
      weekends: '08:00 - 20:00'
    },
    facilities: [
      'Gimnasio completo',
      'Piscina',
      'Spa',
      'Clases grupales',
      'Vestuarios',
      'Estacionamiento'
    ]
  });
});

// Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: 'La ruta solicitada no existe'
  });
});

// Middleware para manejar errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: 'Algo salió mal'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor FitLife ejecutándose en puerto ${PORT}`);
  console.log(`📱 API disponible en: http://localhost:${PORT}`);
  console.log(`📋 Documentación: http://localhost:${PORT}/api`);
});
