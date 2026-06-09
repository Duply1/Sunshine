const testimonials = [
  {
    name: "Sarah & Michael T.",
    child: "Parents of Emma, age 3",
    quote: "Sunshine Kids has been a godsend for our family. Emma runs through the door every morning — she absolutely loves it. The staff remembers every little detail about her preferences and development.",
    stars: 5,
    avatar: "👩‍👧",
  },
  {
    name: "James R.",
    child: "Parent of Noah, age 18 months",
    quote: "As a first-time dad, I was so nervous about daycare. The team here made us feel completely at ease. The daily photo updates and transparent communication are outstanding.",
    stars: 5,
    avatar: "👨‍👦",
  },
  {
    name: "Priya & Raj M.",
    child: "Parents of Aiden & Lily",
    quote: "Both our kids have been here since infancy. The consistency of care, the enrichment programs, and the genuine love the staff has for children — you can't find that anywhere else.",
    stars: 5,
    avatar: "👨‍👩‍👧‍👦",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-amber-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Loved by Families Like Yours
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don&apos;t take our word for it — hear from the families who trust us every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <span className="text-3xl">{t.avatar}</span>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.child}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Review summary */}
        <div className="mt-12 flex justify-center">
          <div className="bg-white rounded-2xl shadow-sm px-8 py-5 flex items-center gap-6">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-amber-500">4.9</p>
              <div className="flex gap-0.5 mt-1">
                {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400">★</span>)}
              </div>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div>
              <p className="font-bold text-gray-800">200+ Reviews</p>
              <p className="text-gray-500 text-sm">on Google & Yelp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
