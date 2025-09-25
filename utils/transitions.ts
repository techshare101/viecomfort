export const transitions = {
  // Durations in milliseconds
  durations: {
    slow: 400,
    medium: 300,
    fast: 200,
  },
  
  // Timing functions for gentle easing
  easing: {
    gentle: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  
  // Framer Motion variants for common animations
  variants: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: {
        duration: 0.4,
        ease: 'easeInOut',
      },
    },
    slideIn: {
      initial: { y: 20, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      exit: { y: 20, opacity: 0 },
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
    highlight: {
      initial: { backgroundColor: 'rgba(59, 130, 246, 0)' },
      animate: { backgroundColor: 'rgba(59, 130, 246, 0.1)' },
      exit: { backgroundColor: 'rgba(59, 130, 246, 0)' },
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  },
  
  // CSS classes for common transitions
  classes: {
    fade: 'transition-opacity duration-300 ease-in-out',
    slide: 'transition-all duration-300 ease-out',
    scale: 'transition-transform duration-300 ease-out',
    color: 'transition-colors duration-200 ease-in-out',
    gentle: 'transition-all duration-400 ease-in-out',
  },
};