import React from 'react';
import ClassFilters from './classes/ClassFilters';
import ClassCard from './classes/ClassCard';
import { classes } from '../data/classes';
import FadeIn from './animations/FadeIn';
import Parallax from './animations/Parallax';

const ClassesSection = () => {
  return (
    <section id="classes" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <FadeIn>
          <h2 className="text-4xl font-bold text-center mb-12">Nuestras Clases</h2>
        </FadeIn>
        <Parallax offset={-20}>
          <ClassFilters />
        </Parallax>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <ClassCard 
              key={index}
              classInfo={classItem}
              imageIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;