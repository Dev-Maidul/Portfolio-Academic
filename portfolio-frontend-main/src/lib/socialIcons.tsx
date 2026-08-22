import { Globe, type LucideIcon } from 'lucide-react';
import type { IconType } from 'react-icons';
import { BsGithub } from 'react-icons/bs';
import { LiaLinkedin } from 'react-icons/lia';
import {
  SiX,
  SiFacebook,
  SiYoutube,
  SiInstagram,
  SiCodeforces,
  SiLeetcode,
  SiHackerrank,
  SiHackerearth,
  SiKaggle,
  SiMedium,
  SiStackoverflow,
  SiDiscord,
  SiTelegram,
  SiBehance,
  SiDribbble,
  SiUpwork,
  SiFiverr,
  SiDevdotto,
} from 'react-icons/si';

type SocialIconEntry = {
  match: string[];
  icon: IconType | LucideIcon;
  color: string;
};

const SOCIAL_ICONS: SocialIconEntry[] = [
  { match: ['github'], icon: BsGithub, color: 'text-gray-700 dark:text-gray-300' },
  { match: ['linkedin'], icon: LiaLinkedin, color: 'text-purple-600' },
  { match: ['twitter', 'x'], icon: SiX, color: 'text-gray-900 dark:text-white' },
  { match: ['facebook'], icon: SiFacebook, color: 'text-blue-600' },
  { match: ['youtube'], icon: SiYoutube, color: 'text-red-600' },
  { match: ['instagram'], icon: SiInstagram, color: 'text-pink-500' },
  { match: ['codeforces'], icon: SiCodeforces, color: 'text-red-500' },
  { match: ['leetcode'], icon: SiLeetcode, color: 'text-orange-500' },
  { match: ['hackerrank'], icon: SiHackerrank, color: 'text-green-600' },
  { match: ['hackerearth'], icon: SiHackerearth, color: 'text-blue-700' },
  { match: ['kaggle'], icon: SiKaggle, color: 'text-blue-500' },
  { match: ['medium'], icon: SiMedium, color: 'text-gray-900 dark:text-white' },
  {
    match: ['stackoverflow', 'stack overflow'],
    icon: SiStackoverflow,
    color: 'text-orange-500',
  },
  { match: ['discord'], icon: SiDiscord, color: 'text-indigo-500' },
  { match: ['telegram'], icon: SiTelegram, color: 'text-sky-500' },
  { match: ['behance'], icon: SiBehance, color: 'text-blue-600' },
  { match: ['dribbble'], icon: SiDribbble, color: 'text-pink-500' },
  { match: ['upwork'], icon: SiUpwork, color: 'text-green-600' },
  { match: ['fiverr'], icon: SiFiverr, color: 'text-green-500' },
  { match: ['dev.to', 'devto', 'dev'], icon: SiDevdotto, color: 'text-gray-900 dark:text-white' },
];

export function getSocialIcon(platform: string): {
  Icon: IconType | LucideIcon;
  color: string;
} {
  const key = platform.trim().toLowerCase();
  const found = SOCIAL_ICONS.find(entry => entry.match.includes(key));
  if (found) return { Icon: found.icon, color: found.color };
  return { Icon: Globe, color: 'text-purple-600' };
}
