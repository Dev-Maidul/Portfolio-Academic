'use client';

import { useProfile } from '@/hooks/useProfile';
import { sectionRegistry, defaultSectionOrder } from './sectionRegistry';

export default function DynamicSections() {
  const profile = useProfile();
  const savedOrder =
    profile.sectionOrder && profile.sectionOrder.length > 0
      ? profile.sectionOrder
      : defaultSectionOrder;
  // Include any section keys added to the registry after this profile's
  // sectionOrder was last saved (e.g. a saved order predating a new section).
  const missing = defaultSectionOrder.filter(key => !savedOrder.includes(key));
  const order = [...savedOrder, ...missing];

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
