import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, CheckSquare, Plus, TrendingUp, DollarSign } from 'lucide-react';
import { activityService } from '../services/activityService';
import { formatCurrency } from '../utils/currencyUtils';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user, isLeader } = useAuth();
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState({
    upcomingCount: 0,
    tasksCount: 0,
    budgetUsed: 0,
    pendingApprovals: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const allActivities = await activityService.getActivities();
      
      // Get upcoming activities (next 3)
      const now = new Date();
      const upcoming = allActivities
        .filter(a => a.date && new Date(a.date) >= now && a.status !== 'Cancelled')
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3);
      
      setActivities(upcoming);

      // Calculate stats
      const upcomingCount = allActivities.filter(
        a => a.date && new Date(a.date) >= now && a.status !== 'Cancelled'
      ).length;

      const pendingApprovals = allActivities.filter(
        a => a.status === 'Pending Approval'
      ).length;

      // Calculate total budget used (this year)
      const totalBudget = allActivities
        .filter(a => a.date && new Date(a.date).getFullYear() === now.getFullYear())
        .reduce((sum, a) => sum + (a.budget?.totalBudget || 0), 0);

      setStats({
        upcomingCount,
        tasksCount: 0, // Will be implemented later with task system
        budgetUsed: totalBudget,
        pendingApprovals,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    try {
      return format(new Date(date), 'MMM d, yyyy');
    } catch {
      return 'TBD';
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Draft': 'badge-draft',
      'Pending Approval': 'badge-pending',
      'Approved': 'badge-approved',
      'In Progress': 'badge-in-progress',
      'Completed': 'badge-completed',
      'Cancelled': 'badge-cancelled',
    };
    return badges[status] || 'badge-draft';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-medium text-navy mb-2">
          Welcome back, {user?.fullName?.split(' ')[0]}!
        </h1>
        <p className="text-gray-600 font-light">
          Here's what's happening with your activities
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-light">Upcoming Activities</p>
              <p className="text-3xl font-medium text-navy mt-2">
                {loading ? '...' : stats.upcomingCount}
              </p>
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
              <p className="text-3xl font-medium text-navy mt-2">
                {loading ? '...' : stats.tasksCount}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded flex items-center justify-center">
              <CheckSquare className="text-yellow-600" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-light">Total Budget</p>
              <p className="text-2xl font-medium text-navy mt-2">
                {loading ? '...' : formatCurrency(stats.budgetUsed)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded flex items-center justify-center">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        {isLeader && (
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-light">Pending Approvals</p>
                <p className="text-3xl font-medium text-navy mt-2">
                  {loading ? '...' : stats.pendingApprovals}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center">
                <TrendingUp className="text-red-600" size={24} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upcoming Activities */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-medium text-navy">Upcoming Activities</h2>
          <Link to="/activities/create" className="btn-primary flex items-center">
            <Plus size={20} className="mr-2" />
            Create Activity
          </Link>
        </div>

        {loading ? (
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
                    <div className="flex items-center gap-4 text-sm text-gray-600 font-light flex-wrap">
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />
                        {formatDate(activity.date)}
                      </span>
                      {activity.activityType && <span>{activity.activityType}</span>}
                      {activity.targetAudience?.length > 0 && (
                        <span className="badge bg-lightBlue text-primary">
                          {activity.targetAudience.join(', ')}
                        </span>
                      )}
                      <span className={`badge ${getStatusBadge(activity.status)}`}>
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
            <p className="text-sm text-gray-400">Click "Create Activity" above to get started</p>
          </div>
        )}

        {activities.length > 0 && (
          <div className="mt-6 text-center">
            <Link to="/activities" className="text-primary hover:text-primary/80 font-light">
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
  );
};

export default Dashboard;
