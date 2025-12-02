import React from 'react';

const HeaderVideo: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-[480px] p-4">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-zinc-800 shadow-md">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
          frameBorder="0"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=f7_yE1t8V4pY9N0j"
          title="YouTube video player"
        ></iframe>
      </div>
    </div>
  );
};

export default HeaderVideo;