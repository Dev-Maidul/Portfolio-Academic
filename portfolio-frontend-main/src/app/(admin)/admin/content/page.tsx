'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Save, Loader2, Upload } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { useResearch } from '@/hooks/useResearch';
import { updateProfile, updateResearch } from '@/lib/contentStore';
import { defaultProfile, type ProfileData } from '@/data/profile';
import { defaultResearch, type ResearchItem } from '@/data/research';
import { uploadImageToImgbb } from '@/utils/imageUpload';

const linesToArray = (text: string) =>
  text
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);

const commaToArray = (text: string) =>
  text
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 sm:p-6 space-y-4">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      {textarea ? (
        <textarea
          rows={rows}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
        />
      )}
    </div>
  );
}

export default function ContentPage() {
  const profile = useProfile();
  const research = useResearch();

  const [form, setForm] = useState<ProfileData>(defaultProfile);
  const [items, setItems] = useState<ResearchItem[]>(defaultResearch);

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingResearch, setSavingResearch] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [galleryCaption, setGalleryCaption] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [galleryError, setGalleryError] = useState('');

  useEffect(() => {
    async function sync() {
      setForm(profile);
    }
    sync();
  }, [profile]);

  useEffect(() => {
    async function sync() {
      setItems(research);
    }
    sync();
  }, [research]);

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      await updateProfile(form);
      setSavedMsg('Profile saved ✓');
      setTimeout(() => setSavedMsg(''), 3000);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddGalleryPhoto = async () => {
    if (!galleryFile) return;
    setUploadingGallery(true);
    setGalleryError('');
    try {
      const url = await uploadImageToImgbb(galleryFile);
      setForm(f => ({
        ...f,
        gallery: [...f.gallery, { url, caption: galleryCaption.trim() }],
      }));
      setGalleryFile(null);
      setGalleryCaption('');
    } catch {
      setGalleryError('Upload failed. Please try again.');
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleSaveResearch = async () => {
    setSavingResearch(true);
    try {
      await updateResearch(items);
      setSavedMsg('Research saved ✓');
      setTimeout(() => setSavedMsg(''), 3000);
    } finally {
      setSavingResearch(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
            Site Content
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Edit every section of the public site. Changes go live for all
            visitors once saved.
          </p>
          {savedMsg && (
            <p className="text-green-600 dark:text-green-400 text-sm mt-2">
              {savedMsg}
            </p>
          )}
        </div>

        {/* HERO */}
        <Card title="Hero">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Full name"
              value={form.name}
              onChange={v => setForm({ ...form, name: v })}
            />
            <Field
              label="Initials (logo)"
              value={form.initials}
              onChange={v => setForm({ ...form, initials: v })}
            />
            <Field
              label="First name"
              value={form.firstName}
              onChange={v => setForm({ ...form, firstName: v })}
            />
            <Field
              label="Last name"
              value={form.lastName}
              onChange={v => setForm({ ...form, lastName: v })}
            />
            <Field
              label="Location"
              value={form.location}
              onChange={v => setForm({ ...form, location: v })}
            />
            <Field
              label="Availability line"
              value={form.availableFor}
              onChange={v => setForm({ ...form, availableFor: v })}
            />
          </div>
          <Field
            label="Headline"
            value={form.headline}
            onChange={v => setForm({ ...form, headline: v })}
          />
          <Field
            label="Rotating roles (comma separated)"
            value={form.roles.join(', ')}
            onChange={v => setForm({ ...form, roles: commaToArray(v) })}
          />
          <Field
            label="Summary"
            textarea
            value={form.summary}
            onChange={v => setForm({ ...form, summary: v })}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="CV / Resume link (URL or /path.pdf)"
              value={form.resumePath}
              onChange={v => setForm({ ...form, resumePath: v })}
            />
            <Field
              label="Hero image path"
              value={form.heroImage}
              onChange={v => setForm({ ...form, heroImage: v })}
            />
          </div>
        </Card>

        {/* ABOUT */}
        <Card title="About Me">
          <Field
            label="About image path"
            value={form.aboutImage}
            onChange={v => setForm({ ...form, aboutImage: v })}
          />
          <Field
            label="Intro line"
            value={form.about.intro}
            onChange={v =>
              setForm({ ...form, about: { ...form.about, intro: v } })
            }
          />
          <Field
            label="My Coding Journey (one paragraph per line)"
            textarea
            rows={4}
            value={form.about.journey.join('\n')}
            onChange={v =>
              setForm({
                ...form,
                about: { ...form.about, journey: linesToArray(v) },
              })
            }
          />
          <Field
            label="Beyond Coding (one paragraph per line)"
            textarea
            rows={4}
            value={form.about.beyondCoding.join('\n')}
            onChange={v =>
              setForm({
                ...form,
                about: { ...form.about, beyondCoding: linesToArray(v) },
              })
            }
          />
          <Field
            label="What I Love Building (one item per line)"
            textarea
            rows={4}
            value={form.about.building.join('\n')}
            onChange={v =>
              setForm({
                ...form,
                about: { ...form.about, building: linesToArray(v) },
              })
            }
          />
        </Card>

        {/* EDUCATION */}
        <Card title="Education">
          <div className="space-y-4">
            {form.education.map((edu, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3 relative"
              >
                <button
                  onClick={() =>
                    setForm({
                      ...form,
                      education: form.education.filter((_, idx) => idx !== i),
                    })
                  }
                  className="absolute top-3 right-3 text-red-500 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="Degree"
                    value={edu.degree}
                    onChange={v => {
                      const next = [...form.education];
                      next[i] = { ...next[i], degree: v };
                      setForm({ ...form, education: next });
                    }}
                  />
                  <Field
                    label="Year"
                    value={edu.year}
                    onChange={v => {
                      const next = [...form.education];
                      next[i] = { ...next[i], year: v };
                      setForm({ ...form, education: next });
                    }}
                  />
                  <Field
                    label="Institution"
                    value={edu.institution}
                    onChange={v => {
                      const next = [...form.education];
                      next[i] = { ...next[i], institution: v };
                      setForm({ ...form, education: next });
                    }}
                  />
                  <Field
                    label="Location"
                    value={edu.location}
                    onChange={v => {
                      const next = [...form.education];
                      next[i] = { ...next[i], location: v };
                      setForm({ ...form, education: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              setForm({
                ...form,
                education: [
                  ...form.education,
                  { degree: '', institution: '', location: '', year: '' },
                ],
              })
            }
            className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline"
          >
            <Plus size={16} /> Add education
          </button>
        </Card>

        {/* EXPERIENCE */}
        <Card title="Experience">
          <div className="space-y-4">
            {form.experience.map((exp, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3 relative"
              >
                <button
                  onClick={() =>
                    setForm({
                      ...form,
                      experience: form.experience.filter(
                        (_, idx) => idx !== i,
                      ),
                    })
                  }
                  className="absolute top-3 right-3 text-red-500 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="Title"
                    value={exp.title}
                    onChange={v => {
                      const next = [...form.experience];
                      next[i] = { ...next[i], title: v };
                      setForm({ ...form, experience: next });
                    }}
                  />
                  <Field
                    label="Company"
                    value={exp.company}
                    onChange={v => {
                      const next = [...form.experience];
                      next[i] = { ...next[i], company: v };
                      setForm({ ...form, experience: next });
                    }}
                  />
                  <Field
                    label="Location"
                    value={exp.location}
                    onChange={v => {
                      const next = [...form.experience];
                      next[i] = { ...next[i], location: v };
                      setForm({ ...form, experience: next });
                    }}
                  />
                  <Field
                    label="Period"
                    value={exp.period}
                    onChange={v => {
                      const next = [...form.experience];
                      next[i] = { ...next[i], period: v };
                      setForm({ ...form, experience: next });
                    }}
                  />
                </div>
                <Field
                  label="Description"
                  textarea
                  value={exp.description}
                  onChange={v => {
                    const next = [...form.experience];
                    next[i] = { ...next[i], description: v };
                    setForm({ ...form, experience: next });
                  }}
                />
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              setForm({
                ...form,
                experience: [
                  ...form.experience,
                  {
                    title: '',
                    company: '',
                    location: '',
                    period: '',
                    description: '',
                  },
                ],
              })
            }
            className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline"
          >
            <Plus size={16} /> Add experience
          </button>
        </Card>

        {/* CONTACT & SOCIAL */}
        <Card title="Contact & Social">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Email"
              value={form.contact.email}
              onChange={v =>
                setForm({ ...form, contact: { ...form.contact, email: v } })
              }
            />
            <Field
              label="Phone"
              value={form.contact.phone}
              onChange={v =>
                setForm({ ...form, contact: { ...form.contact, phone: v } })
              }
            />
            <Field
              label="WhatsApp URL"
              value={form.contact.whatsappUrl}
              onChange={v =>
                setForm({
                  ...form,
                  contact: { ...form.contact, whatsappUrl: v },
                })
              }
            />
            <Field
              label="Availability"
              value={form.contact.availability}
              onChange={v =>
                setForm({
                  ...form,
                  contact: { ...form.contact, availability: v },
                })
              }
            />
            <Field
              label="Response time"
              value={form.contact.responseTime}
              onChange={v =>
                setForm({
                  ...form,
                  contact: { ...form.contact, responseTime: v },
                })
              }
            />
          </div>
          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Social / Profile Links
            </p>
            <datalist id="platform-suggestions">
              {[
                'GitHub',
                'LinkedIn',
                'Website',
                'Twitter',
                'Facebook',
                'YouTube',
                'Instagram',
                'Codeforces',
                'LeetCode',
                'HackerRank',
                'HackerEarth',
                'Kaggle',
                'Medium',
                'StackOverflow',
                'Discord',
                'Telegram',
                'Behance',
                'Dribbble',
                'Upwork',
                'Fiverr',
                'Dev.to',
              ].map(p => (
                <option key={p} value={p} />
              ))}
            </datalist>

            <div className="space-y-3">
              {form.socialLinks.map((social, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <input
                    type="text"
                    list="platform-suggestions"
                    placeholder="Platform (e.g. Codeforces)"
                    value={social.platform}
                    onChange={e => {
                      const next = [...form.socialLinks];
                      next[i] = { ...next[i], platform: e.target.value };
                      setForm({ ...form, socialLinks: next });
                    }}
                    className="w-40 flex-shrink-0 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="https://..."
                    value={social.url}
                    onChange={e => {
                      const next = [...form.socialLinks];
                      next[i] = { ...next[i], url: e.target.value };
                      setForm({ ...form, socialLinks: next });
                    }}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={() =>
                      setForm({
                        ...form,
                        socialLinks: form.socialLinks.filter(
                          (_, idx) => idx !== i,
                        ),
                      })
                    }
                    className="p-2 text-red-500 hover:text-red-600 flex-shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() =>
                setForm({
                  ...form,
                  socialLinks: [
                    ...form.socialLinks,
                    { platform: '', url: '' },
                  ],
                })
              }
              className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline mt-3"
            >
              <Plus size={16} /> Add social link
            </button>
          </div>
        </Card>

        {/* SKILLS & FOOTER */}
        <Card title="Top Skills & Footer">
          <Field
            label="Top skills (comma separated)"
            value={form.topSkills.join(', ')}
            onChange={v => setForm({ ...form, topSkills: commaToArray(v) })}
          />
          <Field
            label="Footer summary"
            textarea
            value={form.footerSummary}
            onChange={v => setForm({ ...form, footerSummary: v })}
          />
        </Card>

        {/* AWARDS */}
        <Card title="Awards & Scholarships">
          <Field
            label="One award per line"
            textarea
            rows={6}
            value={form.awards.join('\n')}
            onChange={v => setForm({ ...form, awards: linesToArray(v) })}
          />
        </Card>

        {/* LEADERSHIP */}
        <Card title="Leadership & Community">
          <div className="space-y-4">
            {form.leadership.map((item, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3 relative"
              >
                <button
                  onClick={() =>
                    setForm({
                      ...form,
                      leadership: form.leadership.filter(
                        (_, idx) => idx !== i,
                      ),
                    })
                  }
                  className="absolute top-3 right-3 text-red-500 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
                <Field
                  label="Title"
                  value={item.title}
                  onChange={v => {
                    const next = [...form.leadership];
                    next[i] = { ...next[i], title: v };
                    setForm({ ...form, leadership: next });
                  }}
                />
                <Field
                  label="Description"
                  textarea
                  value={item.description}
                  onChange={v => {
                    const next = [...form.leadership];
                    next[i] = { ...next[i], description: v };
                    setForm({ ...form, leadership: next });
                  }}
                />
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              setForm({
                ...form,
                leadership: [...form.leadership, { title: '', description: '' }],
              })
            }
            className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline"
          >
            <Plus size={16} /> Add leadership item
          </button>
        </Card>

        {/* CREATIVE WORK */}
        <Card title="Creative Work">
          <Field
            label="Intro (one paragraph per line)"
            textarea
            rows={4}
            value={form.creativeWork.intro.join('\n')}
            onChange={v =>
              setForm({
                ...form,
                creativeWork: {
                  ...form.creativeWork,
                  intro: linesToArray(v),
                },
              })
            }
          />
          <div className="space-y-3">
            {form.creativeWork.links.map((link, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input
                  type="text"
                  placeholder="Label (e.g. YouTube Channel)"
                  value={link.label}
                  onChange={e => {
                    const next = [...form.creativeWork.links];
                    next[i] = { ...next[i], label: e.target.value };
                    setForm({
                      ...form,
                      creativeWork: { ...form.creativeWork, links: next },
                    });
                  }}
                  className="w-48 flex-shrink-0 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="https://..."
                  value={link.url}
                  onChange={e => {
                    const next = [...form.creativeWork.links];
                    next[i] = { ...next[i], url: e.target.value };
                    setForm({
                      ...form,
                      creativeWork: { ...form.creativeWork, links: next },
                    });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <button
                  onClick={() => {
                    const next = form.creativeWork.links.filter(
                      (_, idx) => idx !== i,
                    );
                    setForm({
                      ...form,
                      creativeWork: { ...form.creativeWork, links: next },
                    });
                  }}
                  className="p-2 text-red-500 hover:text-red-600 flex-shrink-0"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              setForm({
                ...form,
                creativeWork: {
                  ...form.creativeWork,
                  links: [...form.creativeWork.links, { label: '', url: '' }],
                },
              })
            }
            className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline"
          >
            <Plus size={16} /> Add link
          </button>

          <div className="pt-5 mt-5 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Videos (shown as a carousel)
            </p>
            <div className="space-y-3">
              {form.creativeWork.videos.map((video, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <input
                    type="text"
                    placeholder="Video title"
                    value={video.title}
                    onChange={e => {
                      const next = [...form.creativeWork.videos];
                      next[i] = { ...next[i], title: e.target.value };
                      setForm({
                        ...form,
                        creativeWork: { ...form.creativeWork, videos: next },
                      });
                    }}
                    className="w-48 flex-shrink-0 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <input
                    type="text"
                    placeholder="YouTube URL"
                    value={video.youtubeUrl}
                    onChange={e => {
                      const next = [...form.creativeWork.videos];
                      next[i] = { ...next[i], youtubeUrl: e.target.value };
                      setForm({
                        ...form,
                        creativeWork: { ...form.creativeWork, videos: next },
                      });
                    }}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={() => {
                      const next = form.creativeWork.videos.filter(
                        (_, idx) => idx !== i,
                      );
                      setForm({
                        ...form,
                        creativeWork: { ...form.creativeWork, videos: next },
                      });
                    }}
                    className="p-2 text-red-500 hover:text-red-600 flex-shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() =>
                setForm({
                  ...form,
                  creativeWork: {
                    ...form.creativeWork,
                    videos: [
                      ...form.creativeWork.videos,
                      { title: '', youtubeUrl: '' },
                    ],
                  },
                })
              }
              className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline mt-3"
            >
              <Plus size={16} /> Add video
            </button>
          </div>
        </Card>

        {/* GALLERY */}
        <Card title="Gallery">
          <p className="text-sm text-gray-500 dark:text-gray-400 -mt-2">
            Upload award ceremony photos, event pictures, etc. Shown as a
            carousel on the public site.
          </p>

          {form.gallery.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {form.gallery.map((photo, i) => (
                <div
                  key={i}
                  className="relative border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.url}
                    alt={photo.caption || `Gallery photo ${i + 1}`}
                    className="w-full h-28 object-cover"
                  />
                  <input
                    type="text"
                    placeholder="Caption"
                    value={photo.caption}
                    onChange={e => {
                      const next = [...form.gallery];
                      next[i] = { ...next[i], caption: e.target.value };
                      setForm({ ...form, gallery: next });
                    }}
                    className="w-full px-2 py-1 text-xs border-t border-gray-200 dark:border-gray-700 focus:outline-none dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    onClick={() =>
                      setForm({
                        ...form,
                        gallery: form.gallery.filter((_, idx) => idx !== i),
                      })
                    }
                    className="absolute top-1.5 right-1.5 bg-black/60 hover:bg-black/80 text-white p-1 rounded-full"
                    aria-label="Remove photo"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
            <input
              type="file"
              accept="image/*"
              onChange={e => setGalleryFile(e.target.files?.[0] ?? null)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-[#FF6B35] file:text-white hover:file:bg-[#ff8c5a]"
            />
            <input
              type="text"
              placeholder="Caption (e.g. CUPB Full Scholarship award ceremony)"
              value={galleryCaption}
              onChange={e => setGalleryCaption(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            {galleryError && (
              <p className="text-sm text-red-500">{galleryError}</p>
            )}
            <button
              onClick={handleAddGalleryPhoto}
              disabled={!galleryFile || uploadingGallery}
              className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploadingGallery ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Upload size={16} />
              )}
              {uploadingGallery ? 'Uploading...' : 'Upload photo'}
            </button>
          </div>
        </Card>

        <button
          onClick={handleSaveProfile}
          disabled={savingProfile}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#FF6B35] hover:bg-[#ff8c5a] text-white rounded-lg font-medium transition disabled:opacity-50"
        >
          {savingProfile ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          Save Profile Sections
        </button>

        {/* RESEARCH */}
        <Card title="Research Experience">
          <div className="space-y-4">
            {items.map((item, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3 relative"
              >
                <button
                  onClick={() =>
                    setItems(items.filter((_, idx) => idx !== i))
                  }
                  className="absolute top-3 right-3 text-red-500 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
                <Field
                  label="Title"
                  value={item.title}
                  onChange={v => {
                    const next = [...items];
                    next[i] = { ...next[i], title: v };
                    setItems(next);
                  }}
                />
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field
                    label="Status (e.g. Under Review)"
                    value={item.status}
                    onChange={v => {
                      const next = [...items];
                      next[i] = { ...next[i], status: v };
                      setItems(next);
                    }}
                  />
                  <Field
                    label="Venue"
                    value={item.venue}
                    onChange={v => {
                      const next = [...items];
                      next[i] = { ...next[i], venue: v };
                      setItems(next);
                    }}
                  />
                </div>
                <Field
                  label="Bullet points (one per line)"
                  textarea
                  rows={5}
                  value={item.bullets.join('\n')}
                  onChange={v => {
                    const next = [...items];
                    next[i] = { ...next[i], bullets: linesToArray(v) };
                    setItems(next);
                  }}
                />
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              setItems([
                ...items,
                { title: '', status: '', venue: '', bullets: [] },
              ])
            }
            className="flex items-center gap-2 text-sm text-[#FF6B35] hover:underline"
          >
            <Plus size={16} /> Add research item
          </button>
        </Card>

        <button
          onClick={handleSaveResearch}
          disabled={savingResearch}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#FF6B35] hover:bg-[#ff8c5a] text-white rounded-lg font-medium transition disabled:opacity-50 mb-8"
        >
          {savingResearch ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          Save Research
        </button>
      </div>
    </div>
  );
}
