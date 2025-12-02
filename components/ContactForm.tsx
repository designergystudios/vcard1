import React, { FormEvent } from 'react';

const ContactForm: React.FC = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    console.log('Form Submitted:', data);
    alert('Message sent! We will get back to you soon.');
    e.currentTarget.reset();
  };

  return (
    <>
      <div className="flex flex-wrap justify-between gap-3 p-4">
        <div className="mx-auto flex min-w-72 flex-col items-center gap-1 text-center">
          <h2 className="text-[32px] font-bold leading-tight tracking-tight text-zinc-900 dark:text-white">
            Contact Me
          </h2>
          <p className="text-sm font-normal leading-normal text-zinc-500 dark:text-[#90a3bc]">
            Let's Get in Touch
          </p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[480px] p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="sr-only" htmlFor="name">
              Name
            </label>
            <input
              className="w-full rounded border border-transparent bg-zinc-100 p-3 text-zinc-900 placeholder:text-zinc-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:bg-card-dark dark:text-white dark:placeholder:text-zinc-500"
              id="name"
              name="name"
              placeholder="Your Name"
              type="text"
              required
            />
          </div>
          <div>
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              className="w-full rounded border border-transparent bg-zinc-100 p-3 text-zinc-900 placeholder:text-zinc-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:bg-card-dark dark:text-white dark:placeholder:text-zinc-500"
              id="email"
              name="email"
              placeholder="Your Email"
              type="email"
              required
            />
          </div>
          <div>
            <label className="sr-only" htmlFor="message">
              Message
            </label>
            <textarea
              className="w-full rounded border border-transparent bg-zinc-100 p-3 text-zinc-900 placeholder:text-zinc-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:bg-card-dark dark:text-white dark:placeholder:text-zinc-500"
              id="message"
              name="message"
              placeholder="Your Message"
              rows={4}
              required
            ></textarea>
          </div>
          <button
            className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-5 text-base font-bold leading-normal tracking-[0.015em] text-white transition-all hover:bg-blue-600 focus:ring-4 focus:ring-blue-300"
            type="submit"
          >
            <span className="truncate">Send Message</span>
          </button>
        </form>
      </div>
    </>
  );
};

export default ContactForm;