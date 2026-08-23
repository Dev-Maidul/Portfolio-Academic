'use client';

import { useEffect, useRef, useState } from 'react';
import { GripVertical, Save, Loader2 } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { updateProfile } from '@/lib/contentStore';
import { sectionRegistry, defaultSectionOrder } from '@/components/common/home/sectionRegistry';

export default function SectionsPage() {
  const profile = useProfile();
  const [order, setOrder] = useState<string[]>(defaultSectionOrder);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const dragIndex = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    async function sync() {
      const savedOrder =
        profile.sectionOrder && profile.sectionOrder.length > 0
          ? profile.sectionOrder
          : defaultSectionOrder;
      const missing = defaultSectionOrder.filter(
        key => !savedOrder.includes(key),
      );
      setOrder([...savedOrder, ...missing]);
    }
    sync();
  }, [profile]);

  const handleDragStart = (index: number) => {
    dragIndex.current = index;
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    const from = dragIndex.current;
    if (from === null || from === index) return;

    const next = [...order];
    const [moved] = next.splice(from, 1);
    next.splice(index, 0, moved);
    setOrder(next);
    dragIndex.current = null;
    setDragOverIndex(null);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ sectionOrder: order });
      setSavedMsg('Section order saved ✓');
      setTimeout(() => setSavedMsg(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-4 sm:p-6 lg:p-8 max-w-2xl">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">
          Section Order
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Drag and drop to reorder how sections appear on the public site
          (between Hero and the Footer). Changes go live for all visitors
          once saved.
        </p>

        {savedMsg && (
          <p className="text-green-600 dark:text-green-400 text-sm mb-4">
            {savedMsg}
          </p>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-2 space-y-1">
          {order.map((key, index) => {
            const entry = sectionRegistry[key];
            if (!entry) return null;

            return (
              <div
                key={key}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={e => handleDragOver(e, index)}
                onDrop={e => handleDrop(e, index)}
                onDragEnd={() => setDragOverIndex(null)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-grab active:cursor-grabbing transition-colors ${
                  dragOverIndex === index
                    ? 'bg-orange-50 dark:bg-orange-900/20 border border-orange-400/50'
                    : 'border border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <GripVertical size={18} className="text-gray-400 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-800 dark:text-white">
                  {entry.label}
                </span>
                <span className="ml-auto text-xs text-gray-400">
                  #{index + 1}
                </span>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#FF6B35] hover:bg-[#ff8c5a] text-white rounded-lg font-medium transition disabled:opacity-50"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          Save Order
        </button>
      </div>
    </div>
  );
}
