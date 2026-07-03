// hooks/useGreeting.ts
// Derives the correct time-based greeting (Good Morning / Afternoon / Evening).
// Pure logic in a hook — easy to unit-test, easy to localise later.

import { useMemo } from 'react';

type GreetingPeriod = 'morning' | 'afternoon' | 'evening';

interface UseGreetingReturn {
  greeting: string;
  period: GreetingPeriod;
}

export function useGreeting(name: string): UseGreetingReturn {
  return useMemo(() => {
    const hour = new Date().getHours();

    let period: GreetingPeriod;
    let label: string;

    if (hour >= 5 && hour < 12) {
      period = 'morning';
      label = 'Good Morning';
    } else if (hour >= 12 && hour < 17) {
      period = 'afternoon';
      label = 'Good Afternoon';
    } else {
      period = 'evening';
      label = 'Good Evening';
    }

    return { greeting: `${label}, ${name}`, period };
  }, [name]);
}