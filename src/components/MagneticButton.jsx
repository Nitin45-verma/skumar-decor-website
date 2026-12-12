import React, { useRef, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const springConfig = { stiffness: 150, damping: 15 };

const MagneticButton = ({ children, className = '', onClick, href, ...props }) => {
  const ref = useRef(null);
  const rafRef = useRef(0);

  // Motion values for magnetic displacement
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring animation physics
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;

      // Calculate displacement (max 12px offset in any direction)
      const maxOffset = 12;
      const offsetX = Math.max(-maxOffset, Math.min(maxOffset, distanceX * 0.35));
      const offsetY = Math.max(-maxOffset, Math.min(maxOffset, distanceY * 0.35));

      x.set(offsetX);
      y.set(offsetY);
    });
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    x.set(0);
    y.set(0);
  }, [x, y]);

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      data-cursor="link"
      className={`inline-flex items-center justify-center cursor-pointer select-none ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default MagneticButton;
