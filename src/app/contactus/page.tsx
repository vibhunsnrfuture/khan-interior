'use client';

import React, { useState, useEffect } from 'react';

export default function ContactUsPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    inquiry: '',
    message: '',
  });

  useEffect(() => {
    const elements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.2 }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const businessPhoneNumber = '+917819004337';

    const fullMessage = `Hello Khan Interior Design's,

I'm interested in your interior design services. Here are my details:

Name: ${form.firstName} ${form.lastName}
Phone: ${form.phone}
Email: ${form.email}
Inquiry Type: ${form.inquiry}

Message:
${form.message}

Looking forward to your response. Thank you!`;

    const encodedMessage = encodeURIComponent(fullMessage);
    const whatsappURL = `https://wa.me/${businessPhoneNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0b0b0b] to-[#1a1a1a] text-white px-6 py-8">
      <section className="max-w-6xl mx-auto text-left mb-14 fade-up opacity-0 translate-y-6 transition-all duration-700">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent animate-pulse">
          Contact Us
        </h1>
        <p className="text-slate-300 max-w-2xl">
          We would love to hear from you. Whether you’re building your dream home, renovating a
          space, or seeking professional interior advice —{' '}
          <span className="text-[#d4af37] font-semibold">Khan Interior Designs</span> is here to
          bring your imagination to life.
        </p>
        <p className="text-slate-400 mt-4 max-w-3xl">
          Fill out the form below or contact us directly. Our team will respond promptly with honest
          suggestions and practical design solutions — no sales pitch, just genuine support.
        </p>
      </section>

      <form onSubmit={handleSubmit}>
        <section className="max-w-6xl mx-auto bg-[#111111]/80 border border-[#d4af37]/40 rounded-2xl p-12 md:p-16 space-y-8 fade-up opacity-0 translate-y-6 transition-all duration-700 shadow-[0_0_25px_#d4af3722]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              label="First Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
            <FormField
              label="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
            />
            <div>
              <label className="block mb-1 text-base text-[#d4af37]">Inquiry Type</label>
              <select
                name="inquiry"
                value={form.inquiry}
                onChange={handleChange}
                className="w-full px-5 py-3 rounded-lg bg-transparent border border-[#d4af37] text-white focus:ring-1 focus:ring-[#d4af37] transition"
                required
              >
                <option value="">Select Inquiry Type</option>
                <option className="text-black">Design</option>
                <option className="text-black">Design & Build</option>
                <option className="text-black">Repair & Maintenance</option>
                <option className="text-black">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block mb-1 text-base text-[#d4af37]">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Enter your Message here..."
              className="w-full px-5 py-3 rounded-lg bg-transparent border border-[#d4af37] text-white resize-none focus:ring-1 focus:ring-[#d4af37] transition"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
            <label className="flex items-center gap-2 text-slate-400 text-base">
              <input type="checkbox" required className="accent-[#d4af37] scale-110" />
              I agree with{' '}
              <a href="#" className="text-[#d4af37] underline">
                Terms of Use
              </a>{' '}
              and{' '}
              <a href="#" className="text-[#d4af37] underline">
                Privacy Policy
              </a>
            </label>

            <button
              type="submit"
              className="bg-gradient-to-r from-[#b88a44] to-[#d4af37] hover:brightness-110 text-black text-base font-semibold px-8 py-3 rounded-lg transition shadow hover:shadow-[0_0_20px_#d4af3766]"
            >
              Send via WhatsApp
            </button>
          </div>
        </section>
      </form>

      <style jsx>{`
        .fade-up {
          will-change: transform, opacity;
        }
      `}</style>
    </main>
  );
}

type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function FormField({ label, name, value, onChange, type = 'text' }: FormFieldProps) {
  return (
    <div>
      <label className="block mb-1 text-base text-[#d4af37]">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label}`}
        className="w-full px-5 py-3 rounded-lg bg-transparent border border-[#d4af37] text-white focus:ring-1 focus:ring-[#d4af37] transition"
        required
      />
    </div>
  );
}
