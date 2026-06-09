"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
                Contact & Enrollment
              </span>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                Start Your Child&apos;s Journey Today
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Fill out the form and a member of our team will reach out within 24 hours to schedule your free tour and discuss enrollment options.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {[
                { emoji: "📍", title: "Location", detail: "123 Sunshine Lane, Maplewood, NY 10001" },
                { emoji: "📞", title: "Phone", detail: "(555) 123-4567" },
                { emoji: "✉️", title: "Email", detail: "hello@sunshinekids.com" },
                { emoji: "🕐", title: "Hours", detail: "Monday – Friday: 7:00 AM – 6:30 PM" },
              ].map(({ emoji, title, detail }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="bg-amber-100 rounded-xl w-12 h-12 flex items-center justify-center text-2xl flex-shrink-0">
                    {emoji}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{title}</p>
                    <p className="text-gray-500 text-sm">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600">We&apos;ve received your inquiry and will be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-xl font-bold text-gray-900">Schedule a Free Tour</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-700">First Name</label>
                    <input
                      type="text"
                      required
                      className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-700">Last Name</label>
                    <input
                      type="text"
                      required
                      className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                      placeholder="Smith"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    required
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Child&apos;s Age</label>
                  <select
                    required
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="">Select age range</option>
                    <option>6 weeks – 18 months (Infant)</option>
                    <option>18 months – 3 years (Toddler)</option>
                    <option>3 – 4 years (Preschool)</option>
                    <option>4 – 6 years (Pre-K)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Message (optional)</label>
                  <textarea
                    rows={3}
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                    placeholder="Any questions or special considerations..."
                  />
                </div>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl text-base transition-colors shadow-lg shadow-amber-200"
                >
                  Request a Tour →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
