import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface PackageCardProps {
  name: string;
  price: number;
  description: string;
  features: string[];
  highlighted?: boolean;
  onSelect?: () => void;
}

function PackageCard({ name, price, description, features, highlighted, onSelect }: PackageCardProps) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-105 ${
        highlighted
          ? 'bg-gradient-to-br from-rose-500 to-pink-600 ring-2 ring-rose-500 shadow-2xl'
          : 'bg-white border-2 border-gray-200 hover:border-rose-300 hover:shadow-xl'
      }`}
    >
      {highlighted && (
        <div className="absolute top-4 right-4 bg-white text-rose-500 px-4 py-1 rounded-full text-sm font-bold">
          POPULAR
        </div>
      )}

      <div className={`p-8 ${highlighted ? 'text-white' : 'text-gray-900'}`}>
        <h3 className="text-3xl font-bold mb-2">{name}</h3>
        <p className={`mb-6 ${highlighted ? 'text-rose-100' : 'text-gray-600'}`}>{description}</p>

        {/* Price */}
        <div className="mb-8">
          <span className="text-5xl font-bold">${price.toLocaleString()}</span>
          <span className={`ml-2 ${highlighted ? 'text-rose-100' : 'text-gray-600'}`}>
            Base package
          </span>
        </div>

        {/* Features List */}
        <ul className="space-y-4 mb-8">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <svg
                className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                  highlighted ? 'text-white' : 'text-rose-500'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className={`text-sm ${highlighted ? 'text-rose-50' : 'text-gray-700'}`}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          onClick={onSelect}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 active:scale-95 ${
            highlighted
              ? 'bg-white text-rose-500 hover:bg-rose-50'
              : 'bg-rose-500 text-white hover:bg-rose-600'
          }`}
        >
          Choose Package
        </button>
      </div>
    </div>
  );
}

export default function PackagesSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const packages = [
    {
      name: 'Intimate',
      price: 3000,
      description: 'Perfect for small, personal celebrations',
      features: [
        'Up to 50 guests',
        'Venue coordination',
        'Day-of coordination',
        'Basic decoration',
        'Vendor communication',
      ],
      highlighted: false,
    },
    {
      name: 'Signature',
      price: 8000,
      description: 'Our most popular package',
      features: [
        'Up to 150 guests',
        'Venue & catering coordination',
        'Custom decoration & design',
        'Photography & videography',
        'Entertainment coordination',
        'Full planning from engagement',
      ],
      highlighted: true,
    },
    {
      name: 'Grand Celebration',
      price: 15000,
      description: 'Complete luxury wedding experience',
      features: [
        'Unlimited guests',
        'Premium venue selection',
        'Luxury catering & menu',
        'Professional photography & cinematography',
        'Entertainment & DJ',
        'Bridal shower & rehearsal planning',
        'Post-wedding coordination',
      ],
      highlighted: false,
    },
  ];

  const handlePackageSelect = (packageName: string) => {
    setSelectedPackage(packageName);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <section
      id="packages"
      ref={ref}
      className={`section-padding bg-white ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-rose-500 font-semibold mb-2 text-sm tracking-wider uppercase">
            Pricing & Packages
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Perfect Package
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Flexible packages to fit your needs and budget. All packages can be customized.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              style={{
                animationDelay: isVisible ? `${index * 0.1}s` : '0s',
              }}
              className={isVisible ? 'animate-fade-in-up' : 'opacity-0'}
            >
              <PackageCard
                {...pkg}
                onSelect={() => handlePackageSelect(pkg.name)}
              />
            </div>
          ))}
        </div>

        {selectedPackage && (
          <div className="mt-12 p-6 bg-rose-50 border-2 border-rose-200 rounded-xl text-center">
            <p className="text-gray-700">
              You selected the <span className="font-bold text-rose-500">{selectedPackage}</span> package.
              Scroll down to contact us for details!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
