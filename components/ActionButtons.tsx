import React from 'react';

const actions = [
  { label: 'WhatsApp', action: () => alert('Opening WhatsApp...') },
  { label: 'Call Me', action: () => alert('Calling...') },
  { label: 'Email Me', action: () => alert('Opening Mail Client...') },
  { label: 'My Website', action: () => alert('Navigating to Website...') },
];

const ActionButtons: React.FC = () => {
  return (
    <div className="flex justify-center">
      <div className="flex max-w-[480px] flex-1 flex-col items-stretch gap-3 px-4 py-3">
        {actions.map((btn) => (
          <button
            key={btn.label}
            onClick={btn.action}
            className="flex h-12 w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-5 text-base font-bold leading-normal tracking-[0.015em] text-white shadow-md shadow-blue-500/20 transition-all hover:bg-blue-800 hover:shadow-lg focus:ring-4 focus:ring-blue-300 dark:shadow-blue-900/30"
          >
            <span className="truncate">{btn.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ActionButtons;