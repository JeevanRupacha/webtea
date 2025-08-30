import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Mountain, Award } from "lucide-react";

export default function Home() {
  const featuredTeas = [
    {
      id: 1,
      name: "Ilam Black Tea",
      description: "Premium black tea from the Ilam region",
      price: 25.99,
      image: "/teas/ilam-black.jpg",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Darjeeling Green",
      description: "Fresh green tea with delicate flavors",
      price: 22.99,
      image: "/teas/darjeeling-green.jpg",
      rating: 4.6,
    },
    {
      id: 3,
      name: "Himalayan White",
      description: "Rare white tea from high altitudes",
      price: 35.99,
      image: "/teas/himalayan-white.jpg",
      rating: 4.9,
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[600px] rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-emerald-800/60 z-10" />
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center" />
        <div className="relative z-20 h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Discover Nepal&apos;s
              <span className="block text-emerald-300">Finest Teas</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-100">
              From the majestic Himalayas to your cup, experience the authentic taste of Nepalese tea culture
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/teas"
                className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                Explore Our Teas
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-slate-900 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-200">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mountain className="text-green-600" size={32} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">High Altitude Grown</h3>
          <p className="text-slate-600">
            Our teas are cultivated in the pristine Himalayan mountains at elevations above 6,000 feet
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-200">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="text-green-600" size={32} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Organic & Pure</h3>
          <p className="text-slate-600">
            All our teas are organically grown without harmful pesticides or chemicals
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-200">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="text-green-600" size={32} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-slate-800">Premium Quality</h3>
          <p className="text-slate-600">
            Hand-picked and carefully processed to maintain the highest quality standards
          </p>
        </div>
      </section>

      {/* Featured Teas */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white-800 mb-4">Featured Teas</h2>
          <p className="text-white-600 max-w-2xl mx-auto">
            Discover our most popular and highly-rated teas from the finest tea gardens of Nepal
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredTeas.map((tea) => (
            <div key={tea.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-slate-200">
              <div className="h-48 bg-gradient-to-br from-green-200 to-emerald-300 flex items-center justify-center">
                <span className="text-green-700 font-semibold">Tea Image</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-slate-800">{tea.name}</h3>
                  <span className="text-green-600 font-bold">${tea.price}</span>
                </div>
                <p className="text-slate-600 mb-4">{tea.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-sm text-slate-600">{tea.rating}</span>
                  </div>
                  <Link
                    href={`/teas/${tea.id}`}
                    className="text-green-600 hover:text-green-700 font-medium"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/teas"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg"
          >
            View All Teas
            <ArrowRight className="ml-2" size={16} />
          </Link>
        </div>
      </section>

      {/* About Nepal Tea */}
      <section className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">The Story of Nepal Tea</h2>
            <p className="text-slate-600 mb-4">
              Nepal&apos;s tea heritage dates back to the 19th century when tea plants were first introduced 
              to the Ilam region. Today, Nepal produces some of the world&apos;s finest teas, known for their 
              unique flavor profiles and high-altitude cultivation.
            </p>
            <p className="text-slate-600 mb-6">
              Our teas are sourced directly from small family-owned tea gardens, ensuring fair trade 
              practices and supporting local communities while delivering exceptional quality to tea 
              enthusiasts worldwide.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold"
            >
              Learn More About Our Story
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>
          <div className="h-64 bg-gradient-to-br from-green-200 to-emerald-300 rounded-xl flex items-center justify-center">
            <span className="text-green-700 font-semibold">Nepal Tea Gardens</span>
          </div>
        </div>
      </section>
    </div>
  );
}
