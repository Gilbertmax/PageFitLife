import React from 'react';
import { Card } from '../components/ui/Card';
import { FadeIn } from '../components/animations/FadeIn';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Sobre FitLife
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tu destino para una vida saludable y activa. Ofrecemos las mejores 
              instalaciones y programas de fitness para ayudarte a alcanzar tus objetivos.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <FadeIn delay={0.1}>
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💪</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Equipamiento Moderno</h3>
              <p className="text-gray-600">
                Contamos con la última tecnología en equipos de fitness 
                para garantizar entrenamientos efectivos y seguros.
              </p>
            </Card>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Instructores Certificados</h3>
              <p className="text-gray-600">
                Nuestro equipo de profesionales altamente capacitados 
                te guiará en cada paso de tu transformación.
              </p>
            </Card>
          </FadeIn>

          <FadeIn delay={0.3}>
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏊</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Instalaciones Completas</h3>
              <p className="text-gray-600">
                Gimnasio, piscina, spa y áreas de relajación para 
                una experiencia de bienestar integral.
              </p>
            </Card>
          </FadeIn>
        </div>

        <FadeIn delay={0.4}>
          <Card className="p-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h2 className="text-4xl font-bold mb-6">Nuestra Misión</h2>
            <p className="text-xl leading-relaxed max-w-4xl mx-auto">
              En FitLife creemos que cada persona merece vivir su mejor versión. 
              Nuestro compromiso es proporcionar un ambiente motivador, 
              equipos de calidad y programas personalizados que te ayuden a 
              alcanzar tus metas de fitness y bienestar.
            </p>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
};

export default About;
