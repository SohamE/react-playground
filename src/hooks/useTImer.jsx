import { useEffect, useRef, useState } from "react";

const useTimer = (TOTAL_TIME) => {
  const [time, setTime] = useState(TOTAL_TIME);
  const [active, setActive] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    intervalRef.current = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          setActive(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [active]);

  useEffect(() => {
    setTime(TOTAL_TIME);
  }, [TOTAL_TIME]);

  return {
    isRunning: active,
    seconds: time,
    start: () => setActive(true),
    stop: () => setActive(false),
    reset: () => {
      setActive(false);
      setTime(TOTAL_TIME);
    },
  };
};

export default useTimer;
