import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center pt-16 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-amber-200 rounded-full opacity-30 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-orange-200 rounded-full opacity-30 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-100 rounded-full opacity-40 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold w-fit">
              <span>⭐</span> Rated #1 Daycare in the City
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Where Every Child{" "}
              <span className="text-amber-500">Shines</span> &amp; Thrives
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              At Sunshine Kids, we create a warm, safe, and nurturing environment where your little ones learn, play, and grow into confident, curious individuals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors text-center shadow-lg shadow-amber-200"
              >
                Schedule a Tour
              </Link>
              <Link
                href="#programs"
                className="border-2 border-amber-400 text-amber-700 hover:bg-amber-50 px-8 py-4 rounded-full font-bold text-lg transition-colors text-center"
              >
                View Programs
              </Link>
            </div>
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-extrabold text-amber-600">250+</p>
                <p className="text-sm text-gray-500 font-medium">Happy Kids</p>
              </div>
              <div className="w-px bg-gray-200" />
              <div>
                <p className="text-3xl font-extrabold text-amber-600">15+</p>
                <p className="text-sm text-gray-500 font-medium">Years of Care</p>
              </div>
              <div className="w-px bg-gray-200" />
              <div>
                <p className="text-3xl font-extrabold text-amber-600">98%</p>
                <p className="text-sm text-gray-500 font-medium">Parent Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Illustration card */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full">
              <div className="text-center text-8xl mb-4">🌈</div>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { emoji: "🎨", label: "Arts & Crafts" },
                  { emoji: "📚", label: "Learning" },
                  { emoji: "🎵", label: "Music" },
                  { emoji: "🏃", label: "Play Time" },
                  { emoji: "🍎", label: "Nutrition" },
                  { emoji: "💤", label: "Rest Time" },
                ].map(({ emoji, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1 bg-amber-50 rounded-2xl p-3">
                    <span className="text-2xl">{emoji}</span>
                    <span className="text-xs font-semibold text-gray-600">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-amber-500 text-white rounded-2xl p-4 text-center">
                <p className="font-bold">Now Enrolling</p>
                <p className="text-sm opacity-90">Ages 6 weeks – 6 years</p>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-xs font-bold text-gray-800">Licensed &</p>
                <p className="text-xs font-bold text-gray-800">Accredited</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
              <span className="text-2xl">🔒</span>
              <div>
                <p className="text-xs font-bold text-gray-800">Safe &</p>
                <p className="text-xs font-bold text-gray-800">Secure Facility</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
