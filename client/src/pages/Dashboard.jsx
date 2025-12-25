import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { Calendar, CheckSquare, DollarSign, Plus, TrendingUp } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { activityService } from '../services/activityService'
import { format } from 'date-fns'

const Dashboard = () => {
  const { user, isLeader } = useAuth()

  // Fetch user's activities
  const { data: activities = [], isLoading } = useQuery({
    queryKey: ['activities', 'dashboard'],
    queryFn: () => activityService.getActivities({ limit: 3 }),
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-medium text-navy mb-2">
            Welcome back, {user?.fullName?.split(' ')[0]}!
          </h1>
          <p className="text-gray-600 font-light">
            Here's what's happening with your activities
          </p>
        </div>
        <Link
          to="/activities/create"
          className="btn-primary hidden md:flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Activity
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-light">Upcoming Activities</p>
              <p className="text-3xl font-medium text-navy mt-2">3</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center">
              <Calendar className="text-primary" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-light">My Tasks</p>
              <p className="text-3xl font-medium text-navy mt-2">7</p>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded flex items-center justify-center">
              <CheckSquare className="text-warning" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-light">Budget Used</p>
              <p className="text-3xl font-medium text-navy mt-2">45%</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded flex items-center justify-center">
              <DollarSign className="text-success" size={24} />
            </div>
          </div>
        </div>

        {isLeader && (
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-light">Pending Approvals</p>
                <p className="text-3xl font-medium text-navy mt-2">2</p>
              </div>
              <div className="w-12 h-12 bg-error/10 rounded flex items-center justify-center">
                <TrendingUp className="text-error" size={24} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upcoming Activities */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-medium text-navy">Upcoming Activities</h2>
          <Link to="/activities/new" className="btn-primary">
            <Plus size={20} />
            Create Activity
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        ) : activities.length > 0 ? (
          <div className="space-y-4">
            {activities.map((activity) => (
              <Link
                key={activity._id}
                to={`/activities/${activity._id}`}
                className="block border border-gray-200 rounded p-4 hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-navy mb-1">{activity.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 font-light">
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />
                        {format(new Date(activity.date), 'MMM d, yyyy')}
                      </span>
                      <span>{activity.activityType}</span>
                      <span className={`badge badge-${activity.status.toLowerCase().replace(' ', '-')}`}>
                        {activity.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-light mb-4">No upcoming activities</p>
            <Link to="/activities/new" className="btn-primary inline-flex">
              <Plus size={20} />
              Create Your First Activity
            </Link>
          </div>
        )}

        {activities.length > 0 && (
          <div className="mt-6 text-center">
            <Link to="/activities" className="text-primary hover:text-primary-dark font-light">
              View all activities →
            </Link>
          </div>
        )}
      </div>

      {/* My Tasks */}
      <div className="card">
        <h2 className="text-2xl font-medium text-navy mb-6">My Tasks</h2>
        <div className="text-center py-12">
          <CheckSquare size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-light">No tasks assigned yet</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
