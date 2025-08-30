'use client';

import { getTeas, type Tea } from '@/lib/data';
import Link from 'next/link';
import { Star, Search, ShoppingCart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/contexts/CartContext';

export default function TeasPage() {
  const [teas, setTeas] = useState<Tea[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('');

  // Load tea data
  useEffect(() => {
    const loadTeas = async () => {
      try {
        const teaData = await getTeas();
        setTeas(teaData);
      } catch (error) {
        console.error('Error loading teas:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTeas();
  }, []);

  // Filter and sort teas
  const filteredTeas = teas.filter(tea => {
    const matchesSearch = tea.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tea.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tea.origin.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || tea.category.toLowerCase().includes(selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const handleAddToCart = (tea: Tea) => {
    addItem({
      id: tea.id,
      name: tea.name,
      price: tea.price,
      category: tea.category,
      origin: tea.origin,
      imageUrl: tea.imageUrl,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading teas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white-800 mb-4">Our Tea Collection</h1>
        <p className="text-white-300 max-w-2xl mx-auto">
          Discover the finest teas from the majestic Himalayas of Nepal. Each tea is carefully selected 
          and sourced from the most prestigious tea gardens.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search teas by name, description, or origin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-slate-900"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-slate-900"
            >
              <option value="">All Categories</option>
              <option value="black">Black Tea</option>
              <option value="green">Green Tea</option>
              <option value="white">White Tea</option>
              <option value="oolong">Oolong Tea</option>
            </select>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-slate-900"
            >
              <option value="">Sort By</option>
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="text-gray-600">
        Showing {filteredTeas.length} of {teas.length} teas
      </div>

      {/* Teas Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeas.map((tea) => (
          <div key={tea.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-slate-200">
            <div className="h-48 bg-gradient-to-br from-green-200 to-emerald-300 flex items-center justify-center">
              <img src={tea.imageUrl} alt={tea.name} width={100} height={100} />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-slate-800">{tea.name}</h3>
                <span className="text-green-600 font-bold">${tea.price}</span>
              </div>
              <p className="text-slate-600 mb-4 line-clamp-2">{tea.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Star className="text-yellow-500 fill-current" size={16} />
                  <span className="ml-1 text-sm text-slate-600">{tea.rating}</span>
                </div>
                <span className="text-sm text-slate-500">{tea.category}</span>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-500">Origin: {tea.origin}</span>
                <span className="text-sm text-slate-500">Stock: {tea.stock}</span>
              </div>
              
              <div className="flex gap-2">
                <Link
                  href={`/teas/${tea.id}`}
                  className="flex-1 text-center py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  View Details
                </Link>
                <button 
                  onClick={() => handleAddToCart(tea)}
                  className="py-2 px-4 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors flex items-center gap-1"
                >
                  <ShoppingCart size={16} />
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories Section */}
      <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Tea Categories</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div 
            className="text-center p-4 border border-slate-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer"
            onClick={() => setSelectedCategory('black')}
          >
            <h3 className="font-semibold text-slate-800 mb-2">Black Tea</h3>
            <p className="text-sm text-slate-600">Rich and full-bodied</p>
          </div>
          <div 
            className="text-center p-4 border border-slate-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer"
            onClick={() => setSelectedCategory('green')}
          >
            <h3 className="font-semibold text-slate-800 mb-2">Green Tea</h3>
            <p className="text-sm text-slate-600">Fresh and delicate</p>
          </div>
          <div 
            className="text-center p-4 border border-slate-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer"
            onClick={() => setSelectedCategory('white')}
          >
            <h3 className="font-semibold text-slate-800 mb-2">White Tea</h3>
            <p className="text-sm text-slate-600">Subtle and refined</p>
          </div>
          <div 
            className="text-center p-4 border border-slate-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors cursor-pointer"
            onClick={() => setSelectedCategory('oolong')}
          >
            <h3 className="font-semibold text-slate-800 mb-2">Oolong Tea</h3>
            <p className="text-sm text-slate-600">Complex and balanced</p>
          </div>
        </div>
      </div>
    </div>
  );
}
