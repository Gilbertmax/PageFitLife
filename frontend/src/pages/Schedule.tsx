import React from 'react';
import { Card } from '../components/ui/Card';
import { FadeIn } from '../components/animations/FadeIn';

const Schedule: React.FC = () => {
  const scheduleData = [
    {
      day: 'Lunes',
      classes: [
        { time: '08:00', name: 'Yoga Matutino', instructor: 'Ana García', duration: '60 min' },
        { time: '10:00', name: 'Pilates', instructor: 'María Rodríguez', duration: '50 min' },
        { time: '18:00', name: 'CrossFit', instructor: 'Carlos López', duration: '45 min' },
        { time: '19:30', name: 'Zumba', instructor: 'Laura Martín', duration: '60 min' }
      ]
    },
    {
      day: 'Martes',
      classes: [
        { time: '07:00', name: 'Spinning', instructor: 'Pedro Sánchez', duration: '45 min' },
        { time: '09:00', name: 'Body Pump', instructor: 'Ana García', duration: '60 min' },
        { time: '17:00', name: 'Boxing', instructor: 'Miguel Torres', duration: '50 min' },
        { time: '20:00', name: 'Yoga Nocturno', instructor: 'Ana García', duration: '60 min' }
      ]
    },
    {
      day: 'Miércoles',
      classes: [
        { time: '08:00', name: 'Yoga Matutino', instructor: 'Ana García', duration: '60 min' },
        { time: '12:00', name: 'Pilates', instructor: 'María Rodríguez', duration: '50 min' },
        { time: '18:00', name: 'CrossFit', instructor: 'Carlos López', duration: '45 min' },
        { time: '19:30', name: 'Aeróbicos', instructor: 'Laura Martín', duration: '45 min' }
      ]
    },
    {
      day: 'Jueves',
      classes: [
        { time: '07:00', name: 'Spinning', instructor: 'Pedro Sánchez', duration: '45 min' },
        { time: '09:00', name: 'Body Pump', instructor: 'Ana García', duration: '60 min' },
        { time: '17:00', name: 'Boxing', instructor: 'Miguel Torres', duration: '50 min' },
        { time: '20:00', name: 'Yoga Nocturno', instructor: 'Ana García', duration: '60 min' }
      ]
    },
    {
      day: 'Viernes',
      classes: [
        { time: '08:00', name: 'Yoga Matutino', instructor: 'Ana García', duration: '60 min' },
        { time: '10:00', name: 'Pilates', instructor: 'María Rodríguez', duration: '50 min' },
        { time: '18:00', name: 'CrossFit', instructor: 'Carlos López', duration: '45 min' },
        { time: '19:30', name: 'Zumba', instructor: 'Laura Martín', duration: '60 min' }
      ]
    },
    {
      day: 'Sábado',
      classes: [
        { time: '09:00', name: 'Yoga Weekend', instructor: 'Ana García', duration: '75 min' },
        { time: '11:00', name: 'Spinning', instructor: 'Pedro Sánchez', duration: '45 min' },
        { time: '16:00', name: 'Body Pump', instructor: 'Ana García', duration: '60 min' },
        { time: '18:00', name: 'Boxing', instructor: 'Miguel Torres', duration: '50 min' }
      ]
    },
    {
      day: 'Domingo',
      classes: [
        { time: '10:00', name: 'Yoga Relax', instructor: 'Ana García', duration: '90 min' },
        { time: '12:00', name: 'Pilates', instructor: 'María Rodríguez', duration: '50 min' },
        { time: '17:00', name: 'Stretching', instructor: 'Laura Martín', duration: '45 min' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-16">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Horario de Clases
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Planifica tu semana con nuestras clases grupales. 
              Encuentra el horario perfecto para tu rutina de ejercicios.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6">
          {scheduleData.map((day, dayIndex) => (
            <FadeIn key={day.day} delay={dayIndex * 0.1}>
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-blue-600 mb-6 border-b-2 border-blue-200 pb-2">
                  {day.day}
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {day.classes.map((classItem, classIndex) => (
                    <div
                      key={classIndex}
                      className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 hover:shadow-md transition-shadow"
                    >
                      <div className="text-sm font-semibold text-blue-600 mb-2">
                        {classItem.time}
                      </div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        {classItem.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-1">
                        Instructor: {classItem.instructor}
                      </p>
                      <p className="text-xs text-gray-500">
                        Duración: {classItem.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.8}>
          <Card className="mt-12 p-8 bg-gradient-to-r from-green-600 to-blue-600 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">¿Listo para Empezar?</h2>
            <p className="text-xl mb-6">
              Únete a nuestras clases y forma parte de la comunidad FitLife
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Ver Membresías
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
                Contactar
              </button>
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
};

export default Schedule;
