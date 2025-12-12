import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}

function TestimonialCard({ name, role, content, rating }: TestimonialCardProps) {
  return (
    <div className="p-8 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      {/* Star Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-700 mb-6 leading-relaxed italic">"{content}"</p>

      {/* Author */}
      <div className="border-t border-gray-200 pt-4">
        <p className="font-bold text-gray-900">{name}</p>
        <p className="text-sm text-gray-600">{role}</p>
      </div>
    </div>
  );
}

export default function TestimonialSection() {
  const { ref, isVisible } = useScrollAnimation();

  const testimonials = [
    {
      name: 'Sarah & Michael',
      role: 'Married June 2024',
      content:
        'Elegance Events made our wedding day absolutely perfect. Every detail was beautifully executed, and the team was responsive and professional throughout the planning process.',
      rating: 5,
    },
    {
      name: 'Jessica & David',
      role: 'Married April 2024',
      content:
        'We cannot recommend them highly enough! From the initial consultation to the final dance, everything was flawless. They truly understood our vision.',
      rating: 5,
    },
    {
      name: 'Amanda & James',
      role: 'Married September 2023',
      content:
        'The attention to detail was incredible. They handled every aspect of our wedding, and we were able to just enjoy the day with our loved ones.',
      rating: 5,
    },
    {
      name: 'Emily & Chris',
      role: 'Married July 2024',
      content:
        'Our wedding was everything we dreamed of and more. The creative team brought our vision to life in ways we never imagined possible.',
      rating: 5,
    },
  ];

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`section-padding bg-gradient-to-b from-slate-50 to-white ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-rose-500 font-semibold mb-2 text-sm tracking-wider uppercase">
            Love Stories
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Couples Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join hundreds of happy couples who trusted us with their special day
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              style={{
                animationDelay: isVisible ? `${index * 0.1}s` : '0s',
              }}
              className={isVisible ? 'animate-fade-in-up' : 'opacity-0'}
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-rose-500">500+</p>
              <p className="text-gray-600 mt-1">Happy Couples</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-rose-500">4.9/5</p>
              <p className="text-gray-600 mt-1">Average Rating</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-rose-500">15+</p>
              <p className="text-gray-600 mt-1">Years in Business</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-rose-500">98%</p>
              <p className="text-gray-600 mt-1">Referral Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
