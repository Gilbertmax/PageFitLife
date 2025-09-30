import { MembershipPlan } from '../types/membership';

export const membershipPlans: MembershipPlan[] = [
  {
    name: "Básico",
    price: "29,99€",
    features: [
      "Acceso a sala de musculación",
      "Clases básicas",
      "Horario limitado",
      "Evaluación inicial",
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "49,99€",
    features: [
      "Acceso ilimitado 24/7",
      "Todas las clases incluidas",
      "Entrenador personal (2 sesiones)",
      "App exclusiva",
      "Nutricionista",
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    price: "79,99€",
    features: [
      "Todo lo incluido en Premium",
      "Entrenador personal ilimitado",
      "Spa y masajes",
      "Parking gratuito",
      "Invitados gratis",
    ],
    highlighted: false,
  },
];