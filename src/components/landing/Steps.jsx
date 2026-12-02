import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { FiSettings, FiPlay, FiCoffee, FiRepeat } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const Step = ({ index, total, progress, icon: Icon, title, body }) => {
  const reduce = useReducedMotion();
  // Each marker lights up when the drawn line reaches it.
  const at = index / (total - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.06), at], [0, 1]);
  const textOpacity = useTransform(lit, [0, 1], [0.4, 1]);

  return (
    <li className="step">
      <div className="step-marker">
        <motion.span className="step-fill" style={{ scale: reduce ? 1 : lit }} />
        <Icon aria-hidden="true" />
      </div>
      <motion.div className="step-text" style={reduce ? undefined : { opacity: textOpacity }}>
        <h3>{title}</h3>
        <p>{body}</p>
      </motion.div>
    </li>
  );
};

const Steps = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { focusDuration, breakDuration } = useSettings();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });

  const steps = [
    {
      icon: FiSettings,
      title: 'Set your times',
      body: 'Open settings to choose how long you focus and how long you rest. Your times are saved on this device.',
    },
    {
      icon: FiPlay,
      title: `Focus for ${Math.round(focusDuration / 60)} minutes`,
      body: 'Press start and work on one thing. The ring empties as the session runs, and you can pause any time.',
    },
    {
      icon: FiCoffee,
      title: `Rest for ${Math.round(breakDuration / 60)} minutes`,
      body: 'When focus ends, the break starts by itself. Stand up, stretch, look away from the screen.',
    },
    {
      icon: FiRepeat,
      title: 'Go again',
      body: 'After the break, the next focus session begins. Reset whenever you want a clean start.',
    },
  ];

  return (
    <section id="how" className="section steps-section" aria-labelledby="how-title">
      <div className="section-inner steps-layout">
        <div className="steps-intro">
          <h2 id="how-title" className="section-title">How a session works</h2>
          <p className="section-lede">
            Four steps, and after the first one you never touch the controls again.
          </p>
        </div>
        <ol ref={ref} className="steps">
          <div className="steps-rail" aria-hidden="true">
            <motion.div
              className="steps-rail-fill"
              style={{ scaleY: reduce ? 1 : scrollYProgress }}
            />
          </div>
          {steps.map((s, i) => (
            <Step key={s.title} index={i} total={steps.length} progress={scrollYProgress} {...s} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Steps;
