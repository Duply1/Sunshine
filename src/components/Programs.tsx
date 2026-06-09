const programs = [
  {
    emoji: "🍼",
    title: "Infant Care",
    age: "6 weeks – 18 months",
    description: "Gentle, loving care for your newest family member. Our trained caregivers focus on bonding, sensory play, and developmental milestones.",
    features: ["1:3 caregiver-to-child ratio", "Daily activity reports", "Sensory play stations"],
    color: "bg-pink-50 border-pink-200",
    badge: "bg-pink-100 text-pink-700",
  },
  {
    emoji: "🧸",
    title: "Toddler Program",
    age: "18 months – 3 years",
    description: "Encouraging independence and curiosity through hands-on exploration, language development, and social skills building.",
    features: ["1:4 caregiver-to-child ratio", "Language & motor skills", "Structured play schedules"],
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    emoji: "🎨",
    title: "Preschool",
    age: "3 – 4 years",
    description: "School-readiness curriculum that blends learning and fun. Children develop literacy, numeracy, and social-emotional skills.",
    features: ["Literacy & math foundations", "Creative arts program", "Outdoor exploration"],
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-700",
  },
  {
    emoji: "🎒",
    title: "Pre-K Program",
    age: "4 – 6 years",
    description: "Comprehensive kindergarten prep with structured learning, STEM activities, and confidence-building experiences.",
    features: ["Kindergarten readiness", "STEM & coding intro", "Public speaking skills"],
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Our Programs
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            A Program for Every Stage
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Each of our age-specific programs is designed by early childhood experts to support your child&apos;s unique developmental journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <div
              key={program.title}
              className={`border-2 rounded-3xl p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow ${program.color}`}
            >
              <div className="text-5xl">{program.emoji}</div>
              <div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${program.badge}`}>
                  {program.age}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">{program.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
              <ul className="flex flex-col gap-2 mt-auto">
                {program.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-amber-500 font-bold">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="mt-4 w-full bg-white border-2 border-amber-400 text-amber-700 hover:bg-amber-50 rounded-full py-2 font-semibold text-sm transition-colors">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
