'use client';

import { useEffect, useRef, useState } from 'react';
import { GripVertical, Save, Loader2, Plus, Trash2, Upload } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { updateProfile } from '@/lib/contentStore';
import { uploadImageToImgbb } from '@/utils/imageUpload';
import {
  sectionRegistry,
  defaultSectionOrder,
} from '@/components/common/home/sectionRegistry';
import type { CustomSection } from '@/data/profile';

export default function SectionsPage() {
  const profile = useProfile();
  const [order, setOrder] = useState<string[]>(defaultSectionOrder);
  const [customSections, setCustomSections] = useState<CustomSection[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const dragIndex = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newImageFile, setNewImageFile] = useState<File | null>(null);
  const [addingSection, setAddingSection] = useState(false);
  const [addError, setAddError] = useState('');

  useEffect(() => {
    async function sync() {
      const savedOrder =
        profile.sectionOrder && profile.sectionOrder.length > 0
          ? profile.sectionOrder
          : defaultSectionOrder;
      const customIds = profile.customSections.map(cs => cs.id);
      const missing = [...defaultSectionOrder, ...customIds].filter(
        key => !savedOrder.includes(key),
      );
      setOrder([...savedOrder, ...missing]);
      setCustomSections(profile.customSections);
    }
    sync();
  }, [profile]);

  const labelFor = (key: string) => {
    const entry = sectionRegistry[key];
    if (entry) return entry.label;
    const custom = customSections.find(cs => cs.id === key);
    return custom?.title ?? key;
  };

  const isCustom = (key: string) => !sectionRegistry[key];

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

  const handleDeleteCustom = (id: string) => {
    setCustomSections(prev => prev.filter(cs => cs.id !== id));
    setOrder(prev => prev.filter(key => key !== id));
  };

  const handleAddSection = async () => {
    if (!newTitle.trim() || !newContent.trim()) {
      setAddError('Title and content are required.');
      return;
    }
    setAddingSection(true);
    setAddError('');
    try {
      let image: string | undefined;
      if (newImageFile) {
        image = await uploadImageToImgbb(newImageFile);
      }
      const section: CustomSection = {
        id: `custom-${Date.now()}`,
        title: newTitle.trim(),
        subtitle: newSubtitle.trim() || undefined,
        content: newContent
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean),
        image,
      };
      setCustomSections(prev => [...prev, section]);
      setOrder(prev => [...prev, section.id]);
      setNewTitle('');
      setNewSubtitle('');
      setNewContent('');
      setNewImageFile(null);
    } catch {
      setAddError('Failed to add section. Please try again.');
    } finally {
      setAddingSection(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ sectionOrder: order, customSections });
      setSavedMsg('Sections saved ✓');
      setTimeout(() => setSavedMsg(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-4 sm:p-6 lg:p-8 max-w-2xl">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">
          Sections
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Drag and drop to reorder how sections appear on the public site
          (between Hero and the Footer), or add a brand new section below.
          Changes go live for all visitors once saved.
        </p>

        {savedMsg && (
          <p className="text-green-600 dark:text-green-400 text-sm mb-4">
            {savedMsg}
          </p>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-2 space-y-1">
          {order.map((key, index) => (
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
                {labelFor(key)}
              </span>
              {isCustom(key) && (
                <span className="text-xs px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full">
                  Custom
                </span>
              )}
              <span className="ml-auto text-xs text-gray-400">
                #{index + 1}
              </span>
              {isCustom(key) && (
                <button
                  onClick={() => handleDeleteCustom(key)}
                  className="p-1 text-red-500 hover:text-red-600"
                  title="Delete section"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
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

        {/* ADD NEW SECTION */}
        <div className="mt-10 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Add a New Section
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 -mt-2">
            Creates a fully new homepage section with its own title and
            content — no code changes needed. It&apos;s appended to the list
            above; drag it into place, then click Save Order.
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="e.g. Certifications"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Subtitle (optional)
            </label>
            <input
              type="text"
              value={newSubtitle}
              onChange={e => setNewSubtitle(e.target.value)}
              placeholder="Short line shown under the title"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Content (one paragraph per line) *
            </label>
            <textarea
              rows={4}
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              placeholder="Write one or more paragraphs..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={e => setNewImageFile(e.target.files?.[0] ?? null)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-[#FF6B35] file:text-white hover:file:bg-[#ff8c5a]"
            />
          </div>

          {addError && <p className="text-sm text-red-500">{addError}</p>}

          <button
            onClick={handleAddSection}
            disabled={addingSection}
            className="flex items-center gap-2 px-4 py-2 border border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35] hover:text-white rounded-lg font-medium transition disabled:opacity-50"
          >
            {addingSection ? (
              <Loader2 size={16} className="animate-spin" />
            ) : newImageFile ? (
              <Upload size={16} />
            ) : (
              <Plus size={16} />
            )}
            {addingSection ? 'Adding...' : 'Add Section'}
          </button>
        </div>
      </div>
    </div>
  );
}
