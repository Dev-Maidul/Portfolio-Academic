'use client';

import { useProfile } from '@/hooks/useProfile';
import { sectionRegistry, defaultSectionOrder } from './sectionRegistry';
import CustomSectionBlock from './CustomSectionBlock';

export default function DynamicSections() {
  const profile = useProfile();
  const savedOrder =
    profile.sectionOrder && profile.sectionOrder.length > 0
      ? profile.sectionOrder
      : defaultSectionOrder;
  // Include any section keys added to the registry after this profile's
  // sectionOrder was last saved (e.g. a saved order predating a new section),
  // and any custom sections created from /admin/sections that aren't in the
  // saved order yet (new ones default to appended at the end).
  const customIds = profile.customSections.map(cs => cs.id);
  const missing = [...defaultSectionOrder, ...customIds].filter(
    key => !savedOrder.includes(key),
  );
  const order = [...savedOrder, ...missing];

  return (
    <>
      {order.map(key => {
        const entry = sectionRegistry[key];
        if (entry) {
          const { Component } = entry;
          return <Component key={key} />;
        }
        const custom = profile.customSections.find(cs => cs.id === key);
        if (custom) {
          return <CustomSectionBlock key={key} section={custom} />;
        }
        return null;
      })}
    </>
  );
}
