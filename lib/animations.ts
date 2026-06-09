import { Variants } from 'framer-motion';

export const defaultTransition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom premium cubic-bezier easing for ultra-smooth luxury feel (easeOutExpo)
};

export const fadeUp: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: defaultTransition
  }
};

export const fadeIn: Variants = {
  hidden: { 
    opacity: 0 
  },
  visible: { 
    opacity: 1,
    transition: defaultTransition
  }
};

export const scaleIn: Variants = {
  hidden: { 
    scale: 0.95, 
    opacity: 0 
  },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: defaultTransition
  }
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};
