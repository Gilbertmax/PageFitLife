import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
}

const ScaleIn = ({ children, delay = 0 }: ScaleInProps) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{
        scale: inView ? 1 : 0.8,
        opacity: inView ? 1 : 0,
      }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.21, 1.02, 0.73, 0.99],
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScaleIn;