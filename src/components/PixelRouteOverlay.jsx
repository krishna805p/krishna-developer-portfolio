import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PixelTransition from './reactbits/PixelTransition';

const PixelNavContext = createContext(null);

export function PixelTransitionProvider({ children }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(endRef.current);
    };
  }, []);

  const pixelNavigate = useCallback(
    (to) => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        navigate(to);
        return;
      }

      clearTimeout(timerRef.current);
      clearTimeout(endRef.current);

      setVisible(true);
      setActive(true);

      timerRef.current = setTimeout(() => {
        navigate(to);
        setActive(false);
      }, 240);

      endRef.current = setTimeout(() => {
        setVisible(false);
      }, 520);
    },
    [navigate]
  );

  return (
    <PixelNavContext.Provider value={pixelNavigate}>
      {children}
      {visible && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[90] pointer-events-none"
        >
          <PixelTransition
            trigger="manual"
            active={active}
            gridSize={14}
            pixelColor="#9270FF"
            mosaic={0.45}
            pattern="dither"
            pixelAnimation="pop"
            animationStepDuration={0.22}
            className="!w-full !h-full !rounded-none"
            style={{ width: '100vw', height: '100vh' }}
            firstContent={<div className="w-full h-full bg-transparent" />}
            secondContent={<div className="w-full h-full bg-[#08090D]" />}
          />
        </div>
      )}
    </PixelNavContext.Provider>
  );
}

export function usePixelNavigate() {
  const ctx = useContext(PixelNavContext);
  const fallbackNavigate = useNavigate();
  return ctx || fallbackNavigate;
}
