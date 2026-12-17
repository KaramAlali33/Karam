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
    offset: ['start 98%', 'start 78%'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const y = useTransform(smooth, [0, 1], [24, 0]);
  const scale = useTransform(smooth, [0, 1], [0.97, 1]);
  const rotateX = useTransform(smooth, [0, 1], [5, 0]);
  const opacity = useTransform(smooth, [0, 1], [0.35, 1]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className="overflow-x-clip" style={{ perspective: '1100px' }}>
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
