'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

function getCurrentDate() {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'full',
  }).format(new Date());
}

export default function HeaderDate() {
  const currentDate = useSyncExternalStore(subscribe, getCurrentDate, () => 'Loading date...');
  return <p className="text-sm text-slate-600">{currentDate}</p>;
}
