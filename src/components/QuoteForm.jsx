import React, { useState } from 'react'
import { MapPin, Package, Weight, Ruler } from 'lucide-react'

export default function QuoteForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    cargoType: '',
    weight: '',
    dimensions: {
      length: '',
      width: '',
      height: ''
    },
    incoterms: 'FOB'
  })

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Origin & Destination */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
              <MapPin className="h-4 w-4" />
              Origin Port/City
            </label>
            <input
              type="text"
              value={formData.origin}
              onChange={(e) => handleInputChange('origin', e.target.value)}
              placeholder="e.g., Los Angeles, CA"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
              <MapPin className="h-4 w-4" />
              Destination Port/City
            </label>
            <input
              type="text"
              value={formData.destination}
              onChange={(e) => handleInputChange('destination', e.target.value)}
              placeholder="e.g., Hamburg, Germany"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Cargo Details */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
              <Package className="h-4 w-4" />
              Cargo Type
            </label>
            <select
              value={formData.cargoType}
              onChange={(e) => handleInputChange('cargoType', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            >
              <option value="">Select cargo type</option>
              <option value="general">General Cargo</option>
              <option value="dangerous">Dangerous Goods</option>
              <option value="perishable">Perishable</option>
              <option value="oversized">Oversized</option>
              <option value="electronics">Electronics</option>
              <option value="textiles">Textiles</option>
              <option value="machinery">Machinery</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
              <Weight className="h-4 w-4" />
              Total Weight (kg)
            </label>
            <input
              type="number"
              value={formData.weight}
              onChange={(e) => handleInputChange('weight', e.target.value)}
              placeholder="1000"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Dimensions */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-900 mb-2">
            <Ruler className="h-4 w-4" />
            Dimensions (cm)
          </label>
          <div className="grid gap-4 grid-cols-3">
            <input
              type="number"
              value={formData.dimensions.length}
              onChange={(e) => handleInputChange('dimensions.length', e.target.value)}
              placeholder="Length"
              className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <input
              type="number"
              value={formData.dimensions.width}
              onChange={(e) => handleInputChange('dimensions.width', e.target.value)}
              placeholder="Width"
              className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <input
              type="number"
              value={formData.dimensions.height}
              onChange={(e) => handleInputChange('dimensions.height', e.target.value)}
              placeholder="Height"
              className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Incoterms */}
        <div>
          <label className="text-sm font-medium text-gray-900 mb-2 block">
            Incoterms
          </label>
          <select
            value={formData.incoterms}
            onChange={(e) => handleInputChange('incoterms', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="FOB">FOB - Free On Board</option>
            <option value="CIF">CIF - Cost, Insurance & Freight</option>
            <option value="EXW">EXW - Ex Works</option>
            <option value="DDU">DDU - Delivered Duty Unpaid</option>
            <option value="DDP">DDP - Delivered Duty Paid</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-white py-4 rounded-md hover:bg-primary/90 transition-colors duration-base font-semibold text-lg"
        >
          Get Instant Quotes
        </button>
      </form>
    </div>
  )
}