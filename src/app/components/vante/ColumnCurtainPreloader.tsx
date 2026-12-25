import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ColumnCurtainPreloaderProps {
  fill?: string;
}

const COLUMN_RETRACT_DELAY_STEP = [2, 1, 0, 1, 2]; // center (idx 2) -> inner (idx 1,3) -> outer (idx 0,4)
const CURTAIN_EASE: [number, number, number, number] = [1, 0, 0.56, 1];

export function ColumnCurtainPreloader({
  fill = 'rgb(255, 47, 0)',
}: ColumnCurtainPreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDone(true);
      return;
    }

    const t1 = window.setTimeout(() => setStep(1), 1000);
    const t2 = window.setTimeout(() => setStep(2), 1200);
    const t3 = window.setTimeout(() => setStep(3), 1400);
    const tDone = window.setTimeout(() => setDone(true), 2450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [prefersReducedMotion]);

  if (done || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] overflow-hidden ${
        step >= 1 ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const triggerStep = COLUMN_RETRACT_DELAY_STEP[index] + 1;
        const isRetracting = step >= triggerStep;

        return (
          <motion.div
            key={index}
            initial={{ height: 'calc(100% + 20px)' }}
            animate={{ height: isRetracting ? '0%' : 'calc(100% + 20px)' }}
            transition={{
              duration: 1,
              ease: CURTAIN_EASE,
            }}
            style={{
              position: 'absolute',
              top: -20,
              left: `${index * 20}%`,
              width: '20%',
              backgroundColor: fill,
              borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          />
        );
      })}
    </div>
  );
}
