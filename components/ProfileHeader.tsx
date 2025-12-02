import React from 'react';

const ProfileHeader: React.FC = () => {
  return (
    <div className="flex p-4 @container">
      <div className="flex w-full flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-4">
          <div
            className="aspect-square w-32 min-w-32 rounded-full border-4 border-white bg-cover bg-center bg-no-repeat shadow-lg dark:border-zinc-800"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDE3SVn89ZY1cwCDfWoH6qYeTQJRvvYRycDpiEf1lc4DNmZ-AhvO_YUm-fNn0HYr_frNG1TeAh1Zoel3piZ4EcLnPsM2rTXA1s2QWxlQd_w4_EAf013LpJsR8F4zw9P1QgbOufPY5aHS825p-7fTezOlQIJkCmeoCK77xR0dFw2d-GPuAu3ZWMAV9UTjsucBjErkOccQCPrXnQT-qpdBe-M8J4SEroelrP0f-WHBS4g6ulRDsy4q4EJFT8tCRi5QHFhk3c1nVF8xV2Q")',
            }}
            role="img"
            aria-label="Profile picture of Starplus Communication"
          />
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-center text-[22px] font-bold leading-tight tracking-[-0.015em] text-zinc-900 dark:text-white">
              Starplus Communication
            </h1>
            <p className="text-center text-base font-normal leading-normal text-zinc-500 dark:text-[#90a3bc]">
              Digital Marketer & Brand Strategist
            </p>
          </div>
        </div>
        <div className="flex w-full max-w-[480px] gap-3 @[480px]:w-auto">
          <button
            onClick={() => alert('Saved to contacts!')}
            className="flex h-10 flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-zinc-200 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-zinc-900 transition-colors hover:bg-zinc-300 dark:bg-card-dark dark:text-white dark:hover:bg-zinc-700 @[480px]:flex-auto"
          >
            <span className="truncate">Save To Contacts</span>
          </button>
          <button
            onClick={() => alert('Share link copied!')}
            className="flex h-10 flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white transition-opacity hover:opacity-90 @[480px]:flex-auto"
          >
            <span className="truncate">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;