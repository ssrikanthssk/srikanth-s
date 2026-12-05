// components/DynamicMorphing.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";

const NUM_POINTS = 10;
const NUM_PATHS = 2;
const DELAY_POINTS_MAX = 0.3;
const DELAY_PER_PATH = 0.25;

function DynamicMorphing({ onFinished }) {
  const pathRefs = useRef([]);

  useEffect(() => {
    const allPoints = Array.from({ length: NUM_PATHS }, () =>
      Array(NUM_POINTS).fill(100)
    );

    const render = () => {
      for (let i = 0; i < NUM_PATHS; i++) {
        const points = allPoints[i];
        let d = `M 0 0 V ${points[0]} C`;
        for (let j = 0; j < NUM_POINTS - 1; j++) {
          const p = ((j + 1) / (NUM_POINTS - 1)) * 100;
          const cp = p - ((1 / (NUM_POINTS - 1)) * 100) / 2;
          d += ` ${cp} ${points[j]} ${cp} ${points[j + 1]} ${p} ${points[j + 1]}`;
        }
        d += " V 100 H 0";
        pathRefs.current[i]?.setAttribute("d", d);
      }
    };

    render();

    const tl = gsap.timeline({
      onUpdate: render,
      onComplete: () => onFinished?.(),
      defaults: { ease: "power2.inOut", duration: 0.9 },
    });

    const pointsDelay = Array.from(
      { length: NUM_POINTS },
      () => Math.random() * DELAY_POINTS_MAX
    );

    for (let i = 0; i < NUM_PATHS; i++) {
      for (let j = 0; j < NUM_POINTS; j++) {
        tl.to(allPoints[i], { [j]: 0 }, pointsDelay[j] + DELAY_PER_PATH * i);
      }
    }

    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <svg
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path ref={(el) => (pathRefs.current[0] = el)} fill="#2a2a2a" />
      <path ref={(el) => (pathRefs.current[1] = el)} fill="#000000" />
    </svg>
  );
}

export default DynamicMorphing;