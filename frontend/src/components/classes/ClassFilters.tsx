import React from 'react';
import { Filter, Activity, Calendar } from 'lucide-react';
import Button from '../ui/Button';

const ClassFilters = () => {
  const filters = [
    { icon: Filter, label: 'Tipo de Clase' },
    { icon: Activity, label: 'Nivel' },
    { icon: Calendar, label: 'Horario' },
  ];

  return (
    <div className="flex flex-wrap gap-4 mb-8 justify-center">
      {filters.map(({ icon: Icon, label }) => (
        <Button
          key={label}
          variant="outline"
          size="sm"
          className="flex items-center space-x-2"
        >
          <Icon className="h-4 w-4" />
          <span>{label}</span>
        </Button>
      ))}
    </div>
  );
};

export default ClassFilters;