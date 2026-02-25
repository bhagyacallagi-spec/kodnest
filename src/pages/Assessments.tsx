export function Assessments() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Assessments</h1>
      <div className="space-y-4">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Technical Assessment - Week 1</h3>
              <p className="text-gray-500 text-sm mt-1">Duration: 60 minutes • 20 questions</p>
            </div>
            <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors">
              Start
            </button>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Aptitude Test - Basics</h3>
              <p className="text-gray-500 text-sm mt-1">Duration: 45 minutes • 30 questions</p>
            </div>
            <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors">
              Start
            </button>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 opacity-60">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Coding Challenge - Advanced</h3>
              <p className="text-gray-500 text-sm mt-1">Duration: 90 minutes • 3 problems</p>
            </div>
            <span className="text-gray-500 text-sm">Locked</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Assessments
