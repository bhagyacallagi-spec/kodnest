export function Practice() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Practice Problems</h1>
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        <p className="text-gray-600 mb-4">
          Select a category to start practicing coding problems.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Dynamic Programming', 'Graphs', 'Sorting', 'Searching'].map((topic) => (
            <button
              key={topic}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary-50 transition-colors text-left"
            >
              <span className="font-medium text-gray-900">{topic}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Practice
