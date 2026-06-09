const values = [
  { emoji: "❤️", title: "Child-Centered", desc: "Every decision we make puts children's wellbeing first." },
  { emoji: "🤝", title: "Family Partnership", desc: "We work with families as partners in each child's growth." },
  { emoji: "🌱", title: "Holistic Development", desc: "We nurture physical, emotional, social, and cognitive growth." },
  { emoji: "🎓", title: "Qualified Staff", desc: "All caregivers hold early childhood education certifications." },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-xl p-8 relative z-10">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-amber-100 rounded-2xl p-6 text-center">
                  <p className="text-4xl font-extrabold text-amber-600">15+</p>
                  <p className="text-sm font-semibold text-gray-600 mt-1">Years Experience</p>
                </div>
                <div className="bg-green-100 rounded-2xl p-6 text-center">
                  <p className="text-4xl font-extrabold text-green-600">30+</p>
                  <p className="text-sm font-semibold text-gray-600 mt-1">Certified Staff</p>
                </div>
                <div className="bg-blue-100 rounded-2xl p-6 text-center">
                  <p className="text-4xl font-extrabold text-blue-600">250+</p>
                  <p className="text-sm font-semibold text-gray-600 mt-1">Happy Families</p>
                </div>
                <div className="bg-purple-100 rounded-2xl p-6 text-center">
                  <p className="text-4xl font-extrabold text-purple-600">4</p>
                  <p className="text-sm font-semibold text-gray-600 mt-1">Program Levels</p>
                </div>
              </div>
              <div className="mt-6 text-center text-6xl">👩‍🏫👨‍🏫🧒👶</div>
              <p className="text-center text-gray-500 text-sm mt-2">Our dedicated team of early childhood educators</p>
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-200 rounded-3xl opacity-50 -z-0" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-orange-200 rounded-3xl opacity-50 -z-0" />
          </div>

          {/* Text side */}
          <div className="flex flex-col gap-6">
            <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full w-fit">
              About Us
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
              More Than a Daycare — We&apos;re a{" "}
              <span className="text-amber-500">Family</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2009, Sunshine Kids Daycare has been the heart of our community&apos;s childcare. We believe that the early years are the most important years, and our mission is to make every moment count.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our award-winning curriculum combines research-backed early childhood education with the warmth and care of a family environment. Every child is seen, heard, and celebrated.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {values.map(({ emoji, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <span className="text-2xl flex-shrink-0">{emoji}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{title}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
