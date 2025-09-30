import React from 'react';
import { Check } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { MembershipPlan } from '../../types/membership';
import { motion } from 'framer-motion';

interface MembershipCardProps {
  plan: MembershipPlan;
  index: number;
}

const MembershipCard = ({ plan, index }: MembershipCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ scale: plan.highlighted ? 1.02 : 1.05 }}
    >
      <Card
        highlighted={plan.highlighted}
        className={plan.highlighted ? 'bg-purple-600 text-white' : 'bg-gray-50'}
      >
        <div className="p-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-sm">/mes</span>
            </div>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.2 }}
            className="space-y-4 mb-8"
          >
            {plan.features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="flex items-center space-x-3"
              >
                <Check className="h-5 w-5 flex-shrink-0" />
                <span>{feature}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant={plan.highlighted ? 'secondary' : 'primary'}
              className="w-full"
            >
              Comenzar Ahora
            </Button>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
};

export default MembershipCard;