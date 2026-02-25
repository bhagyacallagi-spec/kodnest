export function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Problems Solved</h3>
          <p className="text-3xl font-bold text-primary">42</p>
          <p className="text-gray-500 text-sm mt-1">Keep up the good work!</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Mock Interviews</h3>
          <p className="text-3xl font-bold text-primary">8</p>
          <p className="text-gray-500 text-sm mt-1">Completed this month</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Current Streak</h3>
          <p className="text-3xl font-bold text-primary">12 days</p>
          <p className="text-gray-500 text-sm mt-1">Personal best: 21 days</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
