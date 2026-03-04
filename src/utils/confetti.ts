import confetti from 'canvas-confetti';
import { CONFETTI_CONFIG } from '../constants/theme';

/**
 * Trigger confetti animation
 */
export const triggerConfetti = () => {
  confetti(CONFETTI_CONFIG);
};
