'use client';

import { useProfile } from '@/hooks/useProfile';
import { sectionRegistry, defaultSectionOrder } from './sectionRegistry';

export default function DynamicSections() {
  const profile = useProfile();
  const order =
    profile.sectionOrder && profile.sectionOrder.length > 0
      ? profile.sectionOrder
      : defaultSectionOrder;

  return (
    <>
      {order.map(key => {
        const entry = sectionRegistry[key];
        if (!entry) return null;
        const { Component } = entry;
        return <Component key={key} />;
      })}
    </>
  );
}
