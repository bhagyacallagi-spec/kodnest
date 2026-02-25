export function Resources() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Resources</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Resume Templates</h3>
          <p className="text-gray-600 text-sm mb-4">Professional templates for tech roles.</p>
          <button className="text-primary hover:text-primary-700 font-medium text-sm">
            Download →
          </button>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Interview Tips</h3>
          <p className="text-gray-600 text-sm mb-4">Common questions and best answers.</p>
          <button className="text-primary hover:text-primary-700 font-medium text-sm">
            Read More →
          </button>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Company Guides</h3>
          <p className="text-gray-600 text-sm mb-4">Interview processes at top companies.</p>
          <button className="text-primary hover:text-primary-700 font-medium text-sm">
            Explore →
          </button>
        </div>
      </div>
    </div>
  )
}

export default Resources
