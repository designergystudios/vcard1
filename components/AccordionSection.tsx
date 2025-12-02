import React, { useState } from 'react';
import { AccordionItemProps } from '../types';

const AccordionItem: React.FC<AccordionItemProps> = ({ title, content, isOpen, onToggle }) => {
  return (
    <div className={`flex flex-col rounded-xl bg-zinc-100 px-4 py-2 transition-all dark:bg-card-dark`}>
      <button
        onClick={onToggle}
        className="flex cursor-pointer items-center justify-between gap-6 py-2 w-full text-left"
        aria-expanded={isOpen}
      >
        <p className="text-sm font-medium leading-normal text-zinc-900 dark:text-white">
          {title}
        </p>
        <span
          className={`material-symbols-outlined text-zinc-900 transition-transform dark:text-white ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          expand_more
        </span>
      </button>
      {isOpen && (
        <div className="pb-2 text-sm font-normal leading-normal text-zinc-600 dark:text-[#90a3bc] animate-fadeIn">
          {content}
        </div>
      )}
    </div>
  );
};

const AccordionSection: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>('About Me');

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-3 p-4">
      <AccordionItem
        title="About Me"
        content="A brief, professional biography highlighting skills and experience in digital marketing and brand strategy. Focused on driving growth and creating impactful online presences for businesses of all sizes."
        isOpen={openSection === 'About Me'}
        onToggle={() => toggleSection('About Me')}
      />
      <AccordionItem
        title="My Services"
        content="Offering comprehensive digital marketing solutions including SEO, social media management, content creation, and PPC campaigns to elevate your brand's online presence and drive engagement."
        isOpen={openSection === 'My Services'}
        onToggle={() => toggleSection('My Services')}
      />
    </div>
  );
};

export default AccordionSection;