import React from 'react';

const MapLocation: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-[480px] px-4 py-3">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[32px] font-bold leading-tight tracking-tight text-zinc-900 dark:text-white">
            Find Us Here
          </h2>
          <p className="text-sm font-normal leading-normal text-zinc-500 dark:text-[#90a3bc]">
            Our Office Location
          </p>
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-xl shadow-md">
          <iframe
            allowFullScreen
            className="h-full w-full grayscale-[50%] dark:invert-[90%]"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8187340455086!2d36.82029787496564!3d-1.282500098704285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f117ed9062363%3A0x5352011409893910!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1715881478144!5m2!1sen!2sus"
            style={{ border: 0 }}
            width="600"
            title="Office Location Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default MapLocation;