import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Calendar, MapPin, Users, Search, Filter, DollarSign } from 'lucide-react';
import { activityService } from '../services/activityService';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/currencyUtils';

const Activities = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [organizationFilter, setOrganizationFilter] = useState('all');

  useEffect(() => {
    fetchActivities();
  }, [statusFilter, organizationFilter]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (organizationFilter !== 'all') params.organization = organizationFilter;
      if (searchTerm) params.search = searchTerm;

      const data = await activityService.getActivities(params);
      setActivities(data);
    } catch (error) {
      console.error('Error fetching activities:', error);
      toast.error('Failed to load activities');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchActivities();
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

  const formatDate = (date) => {
    if (!date) return 'TBD';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-medium text-navy">Activities</h1>
        <Link to="/activities/create" className="btn-primary">
          <Plus className="w-5 h-5 mr-2" />
          Create Activity
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Status</option>
            <option value="Draft">Draft</option>
            <option value="Pending Approval">Pending Approval</option>
            <option value="Approved">Approved</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          {/* Organization Filter */}
          <select
            value={organizationFilter}
            onChange={(e) => setOrganizationFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Organizations</option>
            <option value="YW">Young Women</option>
            <option value="YM">Young Men</option>
            <option value="RS">Relief Society</option>
            <option value="EQ">Elders Quorum</option>
            <option value="Primary">Primary</option>
            <option value="Ward-Wide">Ward-Wide</option>
          </select>
        </form>
      </div>

      {/* Activities Grid */}
      {activities.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-700 mb-2">No activities found</h3>
          <p className="text-gray-500 mb-6">
            {searchTerm || statusFilter !== 'all' || organizationFilter !== 'all'
              ? 'Try adjusting your filters'
              : 'Get started by creating your first activity'}
          </p>
          <Link to="/activities/create" className="btn-primary inline-flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Create Activity
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <div
              key={activity._id}
              onClick={() => navigate(`/activities/${activity._id}`)}
              className="card cursor-pointer hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-navy mb-1 line-clamp-2">
                    {activity.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className={`badge ${getStatusBadge(activity.status)}`}>
                      {activity.status}
                    </span>
                    {activity.organization && (
                      <span className="badge bg-lightBlue text-primary">
                        {activity.organization}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{formatDate(activity.date)}</span>
                  {activity.startTime && (
                    <span className="ml-1">at {activity.startTime}</span>
                  )}
                </div>

                {activity.venue?.name && (
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="line-clamp-1">{activity.venue.name}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{activity.expectedAttendance || 0} expected</span>
                  </div>

                  {activity.budget?.totalBudget > 0 && (
                    <div className="flex items-center text-primary font-medium">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span>{formatCurrency(activity.budget.totalBudget)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              {activity.description && (
                <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                  {activity.description}
                </p>
              )}

              {/* Committee Chair */}
              {activity.committee?.chair && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    Chair: {activity.committee.chair.fullName}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Activities;
