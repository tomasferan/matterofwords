"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center">
        <p className="font-serif text-xl italic text-green-brand">
          Thank you. The words will find you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="First name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 border border-text-meta/30 bg-white px-4 py-3 font-sans text-sm text-text-body placeholder:text-text-meta focus:border-green-brand focus:outline-none"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 border border-text-meta/30 bg-white px-4 py-3 font-sans text-sm text-text-body placeholder:text-text-meta focus:border-green-brand focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-green-brand px-6 py-3 font-sans text-sm font-medium tracking-wide text-white transition-colors hover:bg-green-brand/90"
      >
        Join the words
      </button>
    </form>
  );
}
