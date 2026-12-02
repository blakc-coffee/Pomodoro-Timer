import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { useSettings } from '../../context/SettingsContext';
import { scrollToId } from '../../lib/smoothScroll';

const pad = (n) => String(n).padStart(2, '0');
const fmt = (s) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

const lineVariants = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: '0%',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 },
  }),
};

const Hero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { focusDuration, breakDuration } = useSettings();

  // The section is taller than the screen; the stage sticks while the
  // clock "runs" from full focus time to zero as you scroll.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const ring = useTransform(progress, [0, 0.82], [0, 1], { clamp: true });
  const ringRotate = useTransform(progress, [0, 1], [-90, -60]);
  const stageScale = useTransform(progress, [0, 0.82, 1], [1, 0.94, 0.88]);
  const copyY = useTransform(progress, [0, 1], [0, -60]);
  const hintOpacity = useTransform(progress, [0, 0.08], [1, 0]);

  const [clock, setClock] = useState(fmt(focusDuration));
  const [onBreak, setOnBreak] = useState(false);

  useMotionValueEvent(ring, 'change', (v) => {
    setClock(fmt(focusDuration * (1 - v)));
    setOnBreak(v >= 0.999);
  });

  const focusMin = Math.round(focusDuration / 60);
  const breakMin = Math.round(breakDuration / 60);

  return (
    <section ref={ref} className="hero" aria-label="Introduction">
      <div className="hero-stage">
        <motion.div className="hero-copy" style={reduce ? undefined : { y: copyY }}>
          <h1 className="hero-title">
            {[`${focusMin} minutes on.`, `${breakMin} minutes off.`, 'Repeat.'].map((line, i) => (
              <span className="line-mask" key={line}>
                <motion.span
                  className="line"
                  custom={i}
                  variants={lineVariants}
                  initial={reduce ? false : 'hidden'}
                  animate="show"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="hero-lede"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            A quiet Pomodoro timer that keeps the rhythm for you. It switches between
            focus and break on its own, so you only press start once.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.8 }}
          >
            <button className="btn btn-solid" onClick={() => scrollToId('timer')}>
              Start a session
            </button>
            <button className="btn btn-ghost" onClick={() => scrollToId('how')}>
              See how it works
            </button>
          </motion.div>
        </motion.div>

        <motion.div className="hero-dial" style={reduce ? undefined : { scale: stageScale }}>
          <svg viewBox="0 0 200 200" className="dial-svg" aria-hidden="true">
            <circle cx="100" cy="100" r="88" className="dial-trail" />
            {Array.from({ length: 60 }).map((_, i) => (
              <line
                key={i}
                x1="100"
                y1={i % 5 === 0 ? 4 : 7}
                x2="100"
                y2="11"
                className={i % 5 === 0 ? 'tick tick-major' : 'tick'}
                transform={`rotate(${i * 6} 100 100)`}
              />
            ))}
            <motion.circle
              cx="100"
              cy="100"
              r="88"
              className="dial-path"
              style={{ pathLength: reduce ? 0.35 : ring, rotate: reduce ? -90 : ringRotate }}
            />
          </svg>
          <div className="dial-readout" aria-live="off">
            <span className="dial-mode">{onBreak ? 'Break' : 'Focus'}</span>
            <span className="dial-time">{onBreak ? fmt(breakDuration) : clock}</span>
          </div>
        </motion.div>

        <motion.p className="hero-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
          Scroll to run the clock
          <span className="hint-track"><span className="hint-dot" /></span>
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
