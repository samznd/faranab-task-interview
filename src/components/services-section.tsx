'use client';

const ServicesSection = () => {
  return (
    <section id="services" className="px-6 lg:px-20 py-24 bg-gray-50">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Services</h2>
        </div>
        
        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Service Card 1 */}
          <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-64">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
            <div className="absolute inset-0 bg-gray-400">
              {/* Placeholder for construction site image */}
              <div className="w-full h-full bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center">
                <span className="text-6xl">🏗️</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
              <h3 className="text-white text-2xl font-bold mb-2">Construction</h3>
              <p className="text-white/80 text-sm">Professional construction services</p>
            </div>
          </div>
          
          {/* Service Card 2 */}
          <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-64">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
            <div className="absolute inset-0 bg-gray-400">
              {/* Placeholder for excavation image */}
              <div className="w-full h-full bg-gradient-to-br from-orange-300 to-orange-500 flex items-center justify-center">
                <span className="text-6xl">⛏️</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
              <h3 className="text-white text-2xl font-bold mb-2">Excavation</h3>
              <p className="text-white/80 text-sm">Expert excavation work</p>
            </div>
          </div>
          
          {/* Service Card 3 */}
          <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-64">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
            <div className="absolute inset-0 bg-gray-400">
              {/* Placeholder for architecture image */}
              <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-500 flex items-center justify-center">
                <span className="text-6xl">🏛️</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
              <h3 className="text-white text-2xl font-bold mb-2">Architecture</h3>
              <p className="text-white/80 text-sm">Modern architectural design</p>
            </div>
          </div>
        </div>
        
        {/* Featured Service */}
        <div className="bg-white rounded-2xl p-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6">
              <span className="text-red-500">Construction</span>
              <br />
              consultants
            </h3>
            <p className="text-gray-600 mb-6">
              Nullam senectus porttitor phasellus senectus massa posuere facilisis 
              leo sed faucibus et. Arcu sed sed id facilisis gravida et. Nibh est 
              gravida ut viverra sagittis, integer.
            </p>
            <button className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors">
              Get Free Quote
            </button>
          </div>
          
          <div className="relative">
            <div className="aspect-video bg-gray-200 rounded-2xl overflow-hidden">
              {/* Placeholder for consultation image */}
              <div className="w-full h-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center">
                <span className="text-8xl">👷</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

