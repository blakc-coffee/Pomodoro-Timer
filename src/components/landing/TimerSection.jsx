import { motion, useReducedMotion } from 'motion/react';
import ModeSwitcher from '../ModeSwitcher';
import TimerDisplay from '../TimerDisplay';
import { useSettings } from '../../context/SettingsContext';

const TimerSection = () => {
  const reduce = useReducedMotion();
  const { mode, switchMode } = useSettings();

  return (
    <section id="timer" className="section timer-section" aria-labelledby="timer-title">
      <motion.div
        className="timer-card"
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 id="timer-title" className="section-title timer-title">Your timer</h2>
        <ModeSwitcher />
        <TimerDisplay
          onComplete={() => (mode === 'focus' ? switchMode('break') : switchMode('focus'))}
        />
      </motion.div>
    </section>
  );
};

export default TimerSection;
