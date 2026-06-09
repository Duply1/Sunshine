const features = [
  {
    emoji: "🔒",
    title: "Safe & Secure",
    description: "Keycard access, 24/7 cameras, and strict visitor policies keep every child protected at all times.",
  },
  {
    emoji: "🍎",
    title: "Healthy Meals",
    description: "Nutritionist-approved, freshly prepared breakfasts, lunches, and snacks included in your enrollment.",
  },
  {
    emoji: "📱",
    title: "Daily Parent Updates",
    description: "Real-time photos, videos, and activity reports sent straight to your phone through our parent app.",
  },
  {
    emoji: "🌿",
    title: "Outdoor Learning",
    description: "Expansive outdoor play areas with gardens, nature trails, and age-appropriate equipment.",
  },
  {
    emoji: "🎵",
    title: "Enrichment Classes",
    description: "Music, dance, yoga, and art classes woven into the weekly schedule at no extra cost.",
  },
  {
    emoji: "🚗",
    title: "Flexible Drop-off",
    description: "Extended hours from 7 AM to 6:30 PM with easy curbside drop-off and pick-up.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Everything Your Child Deserves
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We go above and beyond to give families peace of mind and children the best start in life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all group"
            >
              <div className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform">
                {feature.emoji}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 lg:p-12 text-center text-white">
          <h3 className="text-3xl font-extrabold mb-4">Ready to Visit Us?</h3>
          <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
            Schedule a free tour and see firsthand why Sunshine Kids is the most trusted daycare in the community.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-amber-600 hover:bg-amber-50 font-bold px-10 py-4 rounded-full text-lg transition-colors shadow-lg"
          >
            Book a Free Tour →
          </a>
        </div>
      </div>
    </section>
  );
}
