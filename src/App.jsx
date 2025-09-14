import React, { useState } from 'react'
import Navbar from './components/Navbar'
import QuoteForm from './components/QuoteForm'
import ShipmentDashboard from './components/ShipmentDashboard'
import DocumentHub from './components/DocumentHub'
import MarketplaceView from './components/MarketplaceView'

function App() {
  const [activeTab, setActiveTab] = useState('quote')
  const [quotes, setQuotes] = useState([])
  const [shipments, setShipments] = useState([])
  const [documents, setDocuments] = useState([])

  const handleQuoteRequest = (quoteData) => {
    // Simulate instant quotes from multiple forwarders
    const mockQuotes = [
      {
        id: Date.now() + 1,
        forwarder: 'GlobalFreight Solutions',
        rate: '$2,450',
        transitTime: '15-18 days',
        validUntil: '2024-01-15',
        rating: 4.8,
        services: ['Door to Door', 'Customs Clearance', 'Insurance']
      },
      {
        id: Date.now() + 2,
        forwarder: 'OceanLink Logistics',
        rate: '$2,280',
        transitTime: '18-22 days',
        validUntil: '2024-01-12',
        rating: 4.6,
        services: ['Port to Port', 'Documentation', 'Tracking']
      },
      {
        id: Date.now() + 3,
        forwarder: 'ExpressCargo International',
        rate: '$2,890',
        transitTime: '12-15 days',
        validUntil: '2024-01-20',
        rating: 4.9,
        services: ['Express Service', 'Real-time Tracking', 'Insurance']
      }
    ]

    setQuotes(mockQuotes)
    setActiveTab('quotes')
  }

  const handleBookShipment = (quote) => {
    const newShipment = {
      id: Date.now(),
      shipmentNumber: `CF${Date.now().toString().slice(-6)}`,
      forwarder: quote.forwarder,
      status: 'Booked',
      origin: 'Los Angeles, CA',
      destination: 'Hamburg, Germany',
      estimatedDelivery: '2024-01-25',
      progress: 10
    }

    setShipments([newShipment, ...shipments])
    setActiveTab('shipments')
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto max-w-6xl px-4 py-lg">
        {activeTab === 'quote' && (
          <div>
            <div className="mb-lg">
              <h1 className="text-display text-gray-900 mb-4">Get Instant Freight Quotes</h1>
              <p className="text-body text-gray-600 max-w-2xl">
                Compare rates from verified freight forwarders and book your shipment in minutes.
              </p>
            </div>
            <QuoteForm onSubmit={handleQuoteRequest} />
          </div>
        )}

        {activeTab === 'quotes' && (
          <div>
            <div className="mb-lg">
              <h1 className="text-display text-gray-900 mb-4">Available Quotes</h1>
              <p className="text-body text-gray-600">
                Compare quotes from our verified freight forwarders.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {quotes.map((quote) => (
                <QuoteCard key={quote.id} quote={quote} onBook={handleBookShipment} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'shipments' && (
          <ShipmentDashboard shipments={shipments} />
        )}

        {activeTab === 'documents' && (
          <DocumentHub documents={documents} setDocuments={setDocuments} />
        )}

        {activeTab === 'marketplace' && (
          <MarketplaceView />
        )}
      </main>
    </div>
  )
}

// Quote Card Component
function QuoteCard({ quote, onBook }) {
  return (
    <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200 hover:shadow-lg transition-shadow duration-base">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-heading text-gray-900">{quote.forwarder}</h3>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span className="text-sm text-gray-600">{quote.rating}</span>
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">Rate:</span>
          <span className="font-semibold text-primary text-lg">{quote.rate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Transit Time:</span>
          <span className="font-medium">{quote.transitTime}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Valid Until:</span>
          <span className="text-sm">{quote.validUntil}</span>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Services Included:</h4>
        <div className="flex flex-wrap gap-2">
          {quote.services.map((service, index) => (
            <span key={index} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-sm">
              {service}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => onBook(quote)}
        className="w-full bg-primary text-white py-3 rounded-md hover:bg-primary/90 transition-colors duration-base font-medium"
      >
        Book This Quote
      </button>
    </div>
  )
}

export default App