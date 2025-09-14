import React from 'react'
import { Package, Truck, Ship, CheckCircle, Clock, MapPin } from 'lucide-react'

const statusIcons = {
  'Booked': Clock,
  'In Transit': Truck,
  'At Port': Ship,
  'Delivered': CheckCircle
}

const statusColors = {
  'Booked': 'text-blue-600 bg-blue-50',
  'In Transit': 'text-orange-600 bg-orange-50',
  'At Port': 'text-purple-600 bg-purple-50',
  'Delivered': 'text-accent bg-accent/10'
}

export default function ShipmentDashboard({ shipments }) {
  if (shipments.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-heading text-gray-900 mb-2">No Shipments Yet</h2>
        <p className="text-body text-gray-600 mb-6">
          Book your first shipment to start tracking here.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-lg">
        <h1 className="text-display text-gray-900 mb-4">Shipment Dashboard</h1>
        <p className="text-body text-gray-600">
          Track all your shipments in real-time from one central location.
        </p>
      </div>

      <div className="grid gap-6">
        {shipments.map((shipment) => (
          <ShipmentCard key={shipment.id} shipment={shipment} />
        ))}
      </div>
    </div>
  )
}

function ShipmentCard({ shipment }) {
  const StatusIcon = statusIcons[shipment.status] || Clock
  
  return (
    <div className="bg-surface rounded-lg shadow-card p-6 border border-gray-200">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Shipment Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-heading text-gray-900">#{shipment.shipmentNumber}</h3>
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${statusColors[shipment.status]}`}>
              <StatusIcon className="h-4 w-4" />
              {shipment.status}
            </span>
          </div>
          
          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{shipment.origin} → {shipment.destination}</span>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Forwarder:</span> {shipment.forwarder}
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Est. Delivery:</span> {shipment.estimatedDelivery}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="lg:w-64">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{shipment.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-slow"
              style={{ width: `${shipment.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 lg:flex-col">
          <button className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-base">
            View Details
          </button>
          <button className="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-base">
            Track
          </button>
        </div>
      </div>
    </div>
  )
}