import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="group p-6 md:p-8 bg-white rounded-xl border border-gray-200 hover:border-rose-300 hover:shadow-lg transition-all duration-300 hover:scale-105">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-rose-500 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      icon: '💍',
      title: 'Wedding Planning',
      description: 'Complete coordination from venue selection to final day execution with attention to every detail.',
    },
    {
      icon: '🎨',
      title: 'Design & Decoration',
      description: 'Creative floral arrangements, themed decorations, and ambiance setting tailored to your vision.',
    },
    {
      icon: '🍽️',
      title: 'Catering & Menu',
      description: 'Premium culinary experience with customized menus from our trusted partner chefs.',
    },
    {
      icon: '📸',
      title: 'Photography',
      description: 'Professional photography and videography to capture your precious moments.',
    },
    {
      icon: '🎵',
      title: 'Entertainment',
      description: 'Live music, DJ services, and entertainment coordination for unforgettable celebrations.',
    },
    {
      icon: '📋',
      title: 'Logistics',
      description: 'Seamless coordination of vendors, timelines, and day-of management.',
    },
  ];

  return (
    <section
      id="services"
      ref={ref}
      className={`section-padding bg-gradient-to-b from-white to-slate-50 ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-rose-500 font-semibold mb-2 text-sm tracking-wider uppercase">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive Wedding Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We handle every aspect of your wedding with professionalism and care
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              style={{
                animationDelay: isVisible ? `${index * 0.1}s` : '0s',
              }}
              className={isVisible ? 'animate-fade-in-up' : 'opacity-0'}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
