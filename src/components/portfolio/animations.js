// Smooth animation variants for consistent motion
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 30 },
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

export const fadeInRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 40 },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export const slideIn = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { type: 'spring', stiffness: 100, damping: 20 },
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 0 0 rgba(163, 177, 138, 0)',
      '0 0 0 10px rgba(163, 177, 138, 0)',
      '0 0 0 0 rgba(163, 177, 138, 0.3)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};

export const floatingAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const rotateAnimation = {
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

// Spring transitions for smooth interactions
export const springTransition = {
  type: 'spring',
  stiffness: 100,
  damping: 15,
  mass: 1,
};

// Easing functions for consistent motion
export const easeFunction = [0.76, 0, 0.24, 1]; // Cubic bezier for smooth reveal

// Text reveal animation for typography
export const textReveal = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeFunction },
};

// Hover animations
export const hoverScale = {
  whileHover: { scale: 1.05 },
  transition: { type: 'spring', stiffness: 300, damping: 10 },
};

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 30px rgba(163, 177, 138, 0.4)',
    transition: { duration: 0.3 },
  },
};

// Sequence animations
export const sequenceContainer = {
  initial: 'hidden',
  animate: 'visible',
  variants: {
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
};

export const sequenceItem = {
  initial: { opacity: 0, y: 20 },
  variants: {
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  },
};
