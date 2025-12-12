export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-gradient-to-br from-slate-50 via-white to-rose-50 pt-24 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[calc(100vh-100px)]">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <p className="text-rose-500 font-semibold mb-3 text-sm tracking-wider uppercase">
              Premium Event Planning
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Your Dream
              <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                {' '}Wedding
              </span>
              , Perfectly Crafted
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              We specialize in creating unforgettable wedding experiences. From intimate ceremonies
              to grand celebrations, every detail is meticulously planned.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#packages" className="btn-primary text-center">
                Explore Packages
              </a>
              <a href="#contact" className="btn-secondary text-center">
                Get Free Consultation
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-rose-500">500+</p>
                <p className="text-sm text-gray-600 mt-1">Happy Couples</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rose-500">15+</p>
                <p className="text-sm text-gray-600 mt-1">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rose-500">98%</p>
                <p className="text-sm text-gray-600 mt-1">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full min-h-96 animate-slide-in-left">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-400 via-pink-300 to-orange-200 rounded-2xl opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/10 to-transparent rounded-2xl" />
            <svg
              className="w-full h-full text-rose-200"
              viewBox="0 0 400 500"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
            >
              <path d="M200 50 C260 50, 310 100, 310 160 L310 350 C310 420, 260 470, 200 470 C140 470, 90 420, 90 350 L90 160 C90 100, 140 50, 200 50 Z M200 100 C160 100, 130 130, 130 170 L130 350 C130 390, 160 420, 200 420 C240 420, 270 390, 270 350 L270 170 C270 130, 240 100, 200 100 Z" />
              <circle cx="120" cy="120" r="30" className="text-rose-300" />
              <circle cx="280" cy="140" r="25" className="text-pink-300" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <p className="text-gray-400 text-sm mb-2 text-center">Scroll to explore</p>
        <svg
          className="w-6 h-6 text-rose-500 mx-auto"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
