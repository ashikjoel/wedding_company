import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  guests: number;
  year: number;
  colors: string[];
}

function PortfolioCard({ title, category, guests, year, colors }: Omit<PortfolioItem, 'id'>) {
  return (
    <div className="group relative overflow-hidden rounded-xl aspect-square bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer">
      {/* Background with colors */}
      <div
        className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"
        style={{
          background: `linear-gradient(135deg, ${colors.join(', ')})`,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div />
        <div className="text-white">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <div className="space-y-1 text-sm text-gray-200">
            <p>{category}</p>
            <p>{guests} guests • {year}</p>
          </div>
        </div>
      </div>

      {/* Icon placeholder */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          className="w-16 h-16 text-gray-300 group-hover:scale-110 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  const { ref, isVisible } = useScrollAnimation();

  const portfolioItems: PortfolioItem[] = [
    {
      id: '1',
      title: 'Garden Elegance',
      category: 'Outdoor Wedding',
      guests: 120,
      year: 2024,
      colors: ['#FF69B4', '#FFB6C1', '#FFC0CB'],
    },
    {
      id: '2',
      title: 'Urban Romance',
      category: 'City Venue',
      guests: 250,
      year: 2024,
      colors: ['#8B0000', '#DC143C', '#FF1493'],
    },
    {
      id: '3',
      title: 'Seaside Dreams',
      category: 'Beach Wedding',
      guests: 85,
      year: 2024,
      colors: ['#00CED1', '#40E0D0', '#AFEEEE'],
    },
    {
      id: '4',
      title: 'Rustic Charm',
      category: 'Barn Wedding',
      guests: 180,
      year: 2023,
      colors: ['#CD853F', '#DAA520', '#F0E68C'],
    },
    {
      id: '5',
      title: 'Winter Wonderland',
      category: 'Indoor Gala',
      guests: 300,
      year: 2023,
      colors: ['#4169E1', '#1E90FF', '#87CEEB'],
    },
    {
      id: '6',
      title: 'Spring Blossom',
      category: 'Garden Wedding',
      guests: 150,
      year: 2023,
      colors: ['#FF00FF', '#DDA0DD', '#EE82EE'],
    },
  ];

  return (
    <section
      id="portfolio"
      ref={ref}
      className={`section-padding bg-white ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-rose-500 font-semibold mb-2 text-sm tracking-wider uppercase">
            Our Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Recent Wedding Celebrations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Each wedding is unique. Here are some of the beautiful celebrations we've created.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              style={{
                animationDelay: isVisible ? `${index * 0.08}s` : '0s',
              }}
              className={isVisible ? 'animate-fade-in-up' : 'opacity-0'}
            >
              <PortfolioCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
