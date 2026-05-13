// sections/ReviewsSection.jsx

import { useInView }  from "../hooks/useInView";
import StarRating     from "../components/StarRating";
import SectionLabel   from "../components/SectionLabel";

const REVIEWS = [
  {
    name:    "Amira Hassan",
    role:    "Product Designer",
    avatar:  "#7d9e7d",
    rating:  5,
    text:    "I've tried every meditation app out there. Serenity is the only one I still use after six months. The interface is so calm it puts me at ease before I even press play.",
  },
  {
    name:    "James Thornton",
    role:    "High School Teacher",
    avatar:  "#85a3b0",
    rating:  5,
    text:    "The mood tracker alone changed how I relate to my own feelings. I started noticing patterns I never would have caught otherwise. Genuinely life-changing.",
  },
  {
    name:    "Lena Müller",
    role:    "Software Engineer",
    avatar:  "#b5a99a",
    rating:  5,
    text:    "My therapist actually recommended this app. The breathing exercises help me manage anxiety in real time, right at my desk. Nothing else comes close.",
  },
  {
    name:    "Omar Al-Farsi",
    role:    "Freelance Writer",
    avatar:  "#a8bfa8",
    rating:  5,
    text:    "The sleep stories are extraordinary. I fall asleep within minutes now. I haven't needed sleeping pills in three months since I started using Serenity.",
  },
  {
    name:    "Priya Nair",
    role:    "Nurse Practitioner",
    avatar:  "#c4b5a0",
    rating:  5,
    text:    "I recommend it to every single patient dealing with stress. The science is solid, the experience is beautiful, and it fits into even the busiest schedules.",
  },
  {
    name:    "Carlos Vega",
    role:    "Startup Founder",
    avatar:  "#8fa88f",
    rating:  5,
    text:    "Running a startup is relentless. Serenity gives me a genuine 10-minute island of calm in the middle of chaos. I protect that time like a meeting.",
  },
];

function ReviewCard({ review, delay, inView }) {
  return (
    <div
      className={`glass-card p-6 flex flex-col gap-4 transition-all duration-700
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <StarRating rating={review.rating} />

      <p className="font-body text-sm text-sage-700 leading-relaxed flex-1">
        "{review.text}"
      </p>

      <div className="flex items-center gap-3 pt-3 border-t border-sage-100">
        <div
          className="w-9 h-9 rounded-full flex-shrink-0"
          style={{ background: review.avatar }}
        />
        <div>
          <p className="font-body text-sm font-medium text-sage-900">{review.name}</p>
          <p className="font-body text-xs text-sage-400">{review.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section id="reviews" className="py-24 bg-parchment" ref={ref}>
      <div className="section-wrap">

        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <SectionLabel className="mb-4">Testimonials</SectionLabel>
          <h2 className="font-display text-5xl sm:text-6xl text-sage-900 mt-4 mb-4">
            Quiet <em className="not-italic text-sage-500">transformations</em>
          </h2>
          <p className="font-body text-sage-500 text-lg max-w-md mx-auto">
            Over 50,000 people have found their calm with Serenity. Here are a few of their stories.
          </p>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <StarRating rating={5} />
            <span className="font-display text-2xl text-sage-800">4.9</span>
            <span className="font-body text-sm text-sage-400">/ 5 · 12,400 reviews</span>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <ReviewCard
              key={r.name}
              review={r}
              delay={i * 90 + 150}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
