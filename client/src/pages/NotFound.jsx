import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary">404</h1>
        <h2 className="text-3xl font-medium text-navy mt-4 mb-2">Page Not Found</h2>
        <p className="text-gray-600 font-light mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/dashboard" className="btn-primary inline-flex">
          <Home size={20} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound
