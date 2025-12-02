import React from 'react';
import { SocialLinkProps } from '../types';

const socialLinks: SocialLinkProps[] = [
  { name: 'Facebook', icon: 'social_leaderboard', url: '#' },
  { name: 'Instagram', icon: 'photo_camera', url: '#' },
  { name: 'LinkedIn', icon: 'group', url: '#' },
  { name: 'Twitter', icon: 'sms', url: '#' },
];

const SocialLinks: React.FC = () => {
  return (
    <div className="px-4 py-3 @container">
      <div className="mx-auto grid max-w-[480px] grid-cols-[repeat(auto-fit,minmax(80px,_1fr))] gap-2">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            className="flex flex-col items-center gap-2 rounded-lg py-2.5 text-center transition-colors hover:bg-zinc-100 dark:hover:bg-card-dark/50"
            onClick={(e) => {
              e.preventDefault();
              alert(`Navigating to ${link.name}`);
            }}
          >
            <div className="rounded-full bg-zinc-200 p-2.5 dark:bg-card-dark">
              <span className="material-symbols-outlined text-zinc-800 dark:text-white">
                {link.icon}
              </span>
            </div>
            <p className="text-sm font-medium leading-normal text-zinc-800 dark:text-white">
              {link.name}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialLinks;