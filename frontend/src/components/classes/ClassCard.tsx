import React from 'react';
import { Clock } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { ClassInfo } from '../../types/class';
import { motion } from 'framer-motion';

interface ClassCardProps {
  classInfo: ClassInfo;
  imageIndex: number;
}

const ClassCard = ({ classInfo, imageIndex }: ClassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: imageIndex * 0.1 }}
    >
      <Card className="group">
        <div className="h-48 bg-gray-200 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            src={`https://source.unsplash.com/640x480/?fitness,gym,${imageIndex}`}
            alt={classInfo.name}
            className="w-full h-full object-cover transition-transform"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="p-6"
        >
          <h3 className="text-xl font-bold mb-2">{classInfo.name}</h3>
          <p className="text-gray-600 mb-4">Instructor: {classInfo.trainer}</p>
          <div className="flex items-center space-x-2 text-gray-500 mb-2">
            <Clock className="h-4 w-4" />
            <span>{classInfo.time}</span>
          </div>
          <div className="flex justify-between items-center mt-4">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full"
            >
              {classInfo.level}
            </motion.span>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="primary" size="sm">
                Reservar
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Card>
    </motion.div>
  );
};

export default ClassCard;