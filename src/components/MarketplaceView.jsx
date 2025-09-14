import React, { useState } from 'react'
import { Search, Filter, Star, MapPin, Globe, Award } from 'lucide-react'

const mockForwarders = [
  {
    id: 1,
    name: 'GlobalFreight Solutions',
    rating: 4.8,
    reviewCount: 156,
    location: 'Los Angeles, CA',
    specializations: ['Ocean Freight', 'Air Freight', 'Customs Clearance'],
    description: 'Leading international freight forwarder with 20+ years of experience in global logistics.',
    verified: true,
    subscriptionLevel: 'Enterprise'
  },
  {
    id: 2,
    name: 'OceanLink Logistics',
    rating: 4.6,
    reviewCount: 89,
    location: 'Hamburg, Germany',
    specializations: ['Ocean Freight', 'Project Cargo', 'Documentation'],
    description: 'European logistics specialist with strong networks across Asia and North America.',
    verified: true,
    subscriptionLevel: 'Pro'
  },
  {
    id: 3,
    name: 'ExpressCargo International',
    rating: 4.9,
    reviewCount: 203,
    location: 'Singapore',
    specializations: ['Express Delivery', 'Air Freight', 'E-commerce'],
    description: 'Fast and reliable cargo services specializing in time-sensitive shipments.',
    verified: true,
    subscriptionLevel: 'Enterprise'
  },
  {
    id: 4,
    name: 'Continental Shipping Co.',
    rating: 4.4,
    reviewCount: 67,
    location: 'Rotterdam, Netherlands',
    specializations: ['Container Shipping', 'Break Bulk', 'Heavy Lift'],
    description: 'Traditional shipping company with expertise in complex cargo handling.',
    verified: true,
    subscriptionLevel: 'Basic'
  }
]

export default function MarketplaceView() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialization, setSelectedSpecialization] = useState('')
  
  const specializations = ['Ocean Freight', 'Air Freight', 'Customs Clearance', 'Express Delivery', 'Project Cargo']
  
  const filteredForwarders = mockForwarders.filter(forwarder => {
    const matchesSearch = forwarder.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         forwarder.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialization = selectedSpecialization === '' || 
                                 forwarder.specializations.includes(selectedSpecialization)
    return matchesSearch && matchesSpecialization
  })

  return (
    <div>
      <div className="mb-lg">
        <h1 className="text-display text-gray-900 mb-4">Freight Forwarder Marketplace</h1>
        <p className="text-body text-gray-600">
          Discover and connect with verified freight forwarders worldwide.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by company name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="lg:w-64">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
              >
                <option value="">All Specializations</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Forwarders Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredForwarders.map((forwarder) => (
          <ForwarderCard key={forwarder.id} forwarder={forwarder} />
        ))}
      </div>

      {filteredForwarders.length === 0 && (
        <div className="text-center py-12">
          <Globe className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-heading text-gray-900 mb-2">No Forwarders Found</h3>
          <p className="text-body text-gray-600">
            Try adjusting your search criteria or filters.
          </p>
        </div>
      )}
    </div>
  )
}

function ForwarderCard({ forwarder }) {
  const subscriptionColors = {
    'Basic': 'bg-gray-100 text-gray-700',
    'Pro': 'bg-blue-100 text-blue-700',
    'Enterprise': 'bg-purple-100 text-purple-700'
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-base">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-heading text-gray-900">{forwarder.name}</h3>
            {forwarder.verified && (
              <Award className="h-5 w-5 text-accent" title="Verified Partner" />
            )}
          </div>
          <div className="flex items-center gap-1 mb-2">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="font-medium">{forwarder.rating}</span>
            <span className="text-sm text-gray-600">({forwarder.reviewCount} reviews)</span>
          </div>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${subscriptionColors[forwarder.subscriptionLevel]}`}>
          {forwarder.subscriptionLevel}
        </span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
        <MapPin className="h-4 w-4" />
        {forwarder.location}
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {forwarder.description}
      </p>

      {/* Specializations */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Specializations:</h4>
        <div className="flex flex-wrap gap-2">
          {forwarder.specializations.map((spec, index) => (
            <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-sm">
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-base text-sm font-medium">
          View Profile
        </button>
        <button className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors duration-base text-sm font-medium">
          Request Quote
        </button>
      </div>
    </div>
  )
}