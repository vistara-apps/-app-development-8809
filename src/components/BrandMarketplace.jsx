import React, { useState } from 'react';
import { Store, Search, Filter, TrendingUp, Users, DollarSign, Star } from 'lucide-react';

const mockBrands = [
  {
    id: 1,
    name: "TechFlow Inc.",
    industry: "Technology",
    logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=80&h=80&fit=crop",
    budget: "$5,000 - $10,000",
    rating: 4.8,
    projects: 24,
    description: "Looking for creators to showcase our latest software products through engaging video content."
  },
  {
    id: 2,
    name: "GreenEarth Co.",
    industry: "Sustainability",
    logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=80&h=80&fit=crop",
    budget: "$2,000 - $5,000",
    rating: 4.9,
    projects: 18,
    description: "Seeking environmental advocates to create content about sustainable living and eco-friendly products."
  },
  {
    id: 3,
    name: "FitLife Studios",
    industry: "Health & Fitness",
    logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=80&h=80&fit=crop",
    budget: "$3,000 - $8,000",
    rating: 4.7,
    projects: 31,
    description: "Partner with fitness enthusiasts to create workout videos and promote healthy lifestyle products."
  }
];

function BrandMarketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');

  const filteredBrands = mockBrands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterIndustry === 'all' || brand.industry.toLowerCase() === filterIndustry;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
          <Store className="w-8 h-8 text-accent mr-3" />
          Brand Marketplace
        </h1>
        <p className="text-text-secondary">
          Connect with brands and monetize your content through sponsored partnerships.
        </p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <div className="card text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <DollarSign className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">$45K+</h3>
          <p className="text-text-secondary">Total Earnings</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">127</h3>
          <p className="text-text-secondary">Active Brands</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">23</h3>
          <p className="text-text-secondary">Completed Projects</p>
        </div>
      </div>
      
      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          
          <select
            value={filterIndustry}
            onChange={(e) => setFilterIndustry(e.target.value)}
            className="px-4 py-2 bg-bg border border-surface/20 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            <option value="all">All Industries</option>
            <option value="technology">Technology</option>
            <option value="sustainability">Sustainability</option>
            <option value="health & fitness">Health & Fitness</option>
            <option value="fashion">Fashion</option>
            <option value="food & beverage">Food & Beverage</option>
          </select>
        </div>
        
        {/* Brand Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBrands.map((brand) => (
            <div key={brand.id} className="bg-bg rounded-lg p-6 border border-surface/20 hover:border-accent/30 transition-all duration-200 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <img 
                    src={brand.logo} 
                    alt={brand.name}
                    className="w-12 h-12 rounded-lg object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {brand.name}
                    </h3>
                    <p className="text-sm text-text-secondary">{brand.industry}</p>
                  </div>
                </div>
                <div className="flex items-center text-sm text-accent">
                  <Star className="w-4 h-4 mr-1 fill-current" />
                  {brand.rating}
                </div>
              </div>
              
              <p className="text-text-secondary mb-4 line-clamp-2">
                {brand.description}
              </p>
              
              <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
                <span className="font-medium text-accent">{brand.budget}</span>
                <span>{brand.projects} projects completed</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <button className="btn-outline flex-1">
                  View Details
                </button>
                <button className="btn-primary flex-1">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BrandMarketplace;