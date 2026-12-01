import { useEffect, useMemo, useState } from 'react';
import { getSessionTimerState } from '../utils/laboratory';

export default function useSessionTimer(assignment) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!assignment) return undefined;

    setNowMs(Date.now());
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [assignment?.assignmentId, assignment?.finEstimado, assignment?.inicio, assignment?.horasUso]);

  return useMemo(
    () => getSessionTimerState(assignment, nowMs),
    [assignment, nowMs]
  );
}
