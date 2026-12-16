import React, { useRef } from 'react';
import {
  motion as Motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

const ScrollSection = ({ children, className = '' }) => {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 65%'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 130, damping: 24 });
  const y = useTransform(smooth, [0, 1], [44, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const rotateX = useTransform(smooth, [0, 1], [6, 0]);
  const opacity = useTransform(smooth, [0, 1], [0.3, 1]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} style={{ perspective: '1100px' }}>
      <Motion.div
        style={{
          y,
          scale,
          rotateX,
          opacity,
          transformOrigin: 'top center',
        }}
        className={className}
      >
        {children}
      </Motion.div>
    </div>
  );
};

export default ScrollSection;
