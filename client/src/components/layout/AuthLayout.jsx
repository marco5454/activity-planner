import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-navy py-6 shadow-sm">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-medium text-white">Activity Planner</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Activity Planner. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default AuthLayout
