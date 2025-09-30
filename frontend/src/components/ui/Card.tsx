import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
}

const Card = ({ children, className, highlighted = false }: CardProps) => {
  return (
    <div
      className={cn(
        "rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition",
        highlighted && "transform scale-105",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;