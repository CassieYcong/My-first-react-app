import { useState } from "react";
import { Button } from "./button";

type ContactProps = {
  title: string;
  description: string;
};

export function Contact({ title, description }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // TODO: send formData to an API endpoint or email service
  }

  return (
    <div className="border border-pink-200 rounded-lg p-4 sm:p-6 lg:p-8 bg-pink-50 w-full max-w-md sm:max-w-xl lg:max-w-2xl mx-auto">
      <h1 className="text-lg sm:text-xl font-semibold mb-2 text-pink-900">{title}</h1>
      <p className="text-sm sm:text-base text-pink-700 mb-6 whitespace-pre-line">{description}</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-pink-900 mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-pink-300 bg-white px-3 sm:px-4 py-2 text-sm sm:text-base text-pink-900 placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-pink-900 mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-pink-300 bg-white px-3 sm:px-4 py-2 text-sm sm:text-base text-pink-900 placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-pink-900 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full rounded-md border border-pink-300 bg-white px-3 sm:px-4 py-2 text-sm sm:text-base text-pink-900 placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none"
            placeholder="Write your message..."
          />
        </div>

        <Button type="submit" className="mt-2">
          Send Message
        </Button>
      </form>
    </div>
  );
}