import React, { useState } from 'react'
import { FileText, Upload, Download, Eye, Plus } from 'lucide-react'

const documentTypes = [
  'Bill of Lading',
  'Commercial Invoice',
  'Packing List',
  'Certificate of Origin',
  'Insurance Certificate',
  'Customs Declaration',
  'Other'
]

export default function DocumentHub({ documents, setDocuments }) {
  const [showUpload, setShowUpload] = useState(false)
  const [uploadForm, setUploadForm] = useState({
    name: '',
    type: '',
    shipmentNumber: ''
  })

  const handleUpload = (e) => {
    e.preventDefault()
    const newDocument = {
      id: Date.now(),
      ...uploadForm,
      uploadDate: new Date().toLocaleDateString(),
      size: '2.1 MB'
    }
    setDocuments([newDocument, ...documents])
    setUploadForm({ name: '', type: '', shipmentNumber: '' })
    setShowUpload(false)
  }

  return (
    <div>
      <div className="mb-lg">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-display text-gray-900 mb-2">Document Hub</h1>
            <p className="text-body text-gray-600">
              Securely store and access all your shipping documents.
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors duration-base"
          >
            <Plus className="h-4 w-4" />
            Upload Document
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal p-6 w-full max-w-md">
            <h3 className="text-heading text-gray-900 mb-4">Upload Document</h3>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Document Name
                </label>
                <input
                  type="text"
                  value={uploadForm.name}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Document Type
                </label>
                <select
                  value={uploadForm.type}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                >
                  <option value="">Select type</option>
                  {documentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Shipment Number (Optional)
                </label>
                <input
                  type="text"
                  value={uploadForm.shipmentNumber}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, shipmentNumber: e.target.value }))}
                  placeholder="CF123456"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PDF, DOC, JPG up to 10MB</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUpload(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors duration-base"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Documents List */}
      {documents.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-heading text-gray-900 mb-2">No Documents Yet</h3>
          <p className="text-body text-gray-600">
            Upload your first document to get started.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {documents.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  )
}

function DocumentCard({ document }) {
  return (
    <div className="bg-surface rounded-lg shadow-card p-4 border border-gray-200 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-md">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h4 className="font-medium text-gray-900">{document.name}</h4>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>{document.type}</span>
            <span>{document.size}</span>
            <span>Uploaded {document.uploadDate}</span>
            {document.shipmentNumber && (
              <span className="bg-gray-100 px-2 py-1 rounded">
                #{document.shipmentNumber}
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors duration-base">
          <Eye className="h-4 w-4" />
        </button>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors duration-base">
          <Download className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}