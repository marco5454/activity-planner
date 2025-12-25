import { CheckCircle, Calendar, MapPin, Users, DollarSign, Edit2 } from 'lucide-react';
import { formatPeso } from '../../../utils/currencyUtils';

const Step6ReviewPublish = ({ formData, goToStep }) => {
  const formatDate = (date) => {
    if (!date) return 'Not set';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatTime = (time) => {
    if (!time) return 'Not set';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const totalMaterials = formData.program?.materials?.length || 0;
  const totalScheduleItems = formData.program?.schedule?.length || 0;
  const totalCategories = formData.budget?.categories?.filter(c => c.estimated > 0).length || 0;
  const totalCommitteeMembers = (formData.committee?.members?.length || 0) + 1; // +1 for chair

  return (
    <div className="space-y-8">
      <div className="text-center">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h2 className="text-3xl font-light text-navy mb-2">Review & Publish</h2>
        <p className="text-gray-600">
          Review all information before publishing your activity
        </p>
      </div>

      {/* Activity Summary Card */}
      <div className="p-6 bg-gradient-to-r from-primary to-navy rounded-lg text-white">
        <h3 className="text-2xl font-light mb-4">{formData.title || 'Untitled Activity'}</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-start">
            <Calendar className="w-5 h-5 mr-2 flex-shrink-0 opacity-80" />
            <div>
              <p className="opacity-80">Date & Time</p>
              <p className="font-medium">{formatDate(formData.date)}</p>
              <p className="font-medium">{formatTime(formData.startTime)}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <MapPin className="w-5 h-5 mr-2 flex-shrink-0 opacity-80" />
            <div>
              <p className="opacity-80">Venue</p>
              <p className="font-medium">{formData.venue?.name || 'Not specified'}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <Users className="w-5 h-5 mr-2 flex-shrink-0 opacity-80" />
            <div>
              <p className="opacity-80">Expected Attendance</p>
              <p className="font-medium">{formData.expectedAttendance || 0} people</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <DollarSign className="w-5 h-5 mr-2 flex-shrink-0 opacity-80" />
            <div>
              <p className="opacity-80">Total Budget</p>
              <p className="font-medium text-xl">{formatPeso(formData.budget?.totalBudget || 0)}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white border-opacity-20">
          <div className="flex flex-wrap gap-2">
            {(formData.targetAudience || []).map(audience => (
              <span key={audience} className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                {audience}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => goToStep(1)}
          className="mt-4 text-sm text-white hover:text-yellow-300 flex items-center"
        >
          <Edit2 className="w-4 h-4 mr-1" />
          Edit Basic Details
        </button>
      </div>

      {/* Goals & Purpose Section */}
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Goals & Purpose</h3>
          <button
            onClick={() => goToStep(2)}
            className="text-sm text-primary hover:text-primary-dark flex items-center"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </button>
        </div>
        
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">Primary Goal:</p>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
              {formData.goals?.primary || 'Not specified'}
            </p>
          </div>
          
          {(formData.goals?.secondary || []).length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Additional Goals:</p>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {formData.goals.secondary.map((goal, index) => (
                  goal && <li key={index}>{goal}</li>
                ))}
              </ul>
            </div>
          )}
          
          {(formData.goals?.scripturalReferences || []).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.goals.scripturalReferences.map((ref, index) => (
                <span key={index} className="px-2 py-1 bg-light-blue text-primary rounded text-sm">
                  {ref}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Program & Schedule Preview */}
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Program & Schedule</h3>
          <button
            onClick={() => goToStep(3)}
            className="text-sm text-primary hover:text-primary-dark flex items-center"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Duration</p>
            <p className="text-lg font-semibold text-gray-900">
              {formData.duration?.hours || 0}h {formData.duration?.minutes || 0}m
            </p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Schedule Items</p>
            <p className="text-lg font-semibold text-gray-900">{totalScheduleItems}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600">Materials</p>
            <p className="text-lg font-semibold text-gray-900">{totalMaterials}</p>
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Budget Overview</h3>
          <button
            onClick={() => goToStep(4)}
            className="text-sm text-primary hover:text-primary-dark flex items-center"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Total Budget</span>
            <span className="text-lg font-semibold text-gray-900">
              {formatPeso(formData.budget?.totalBudget || 0)}
            </span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Categories with Budget</span>
            <span className="text-lg font-semibold text-gray-900">{totalCategories}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Funding Source</span>
            <span className="text-sm font-medium text-gray-900">
              {formData.budget?.fundingSource || 'Organizational Budget'}
            </span>
          </div>
          
          {formData.budget?.totalBudget > 10000 && (
            <div className="flex items-start p-3 bg-amber-50 border border-amber-200 rounded">
              <span className="text-sm text-amber-800">
                ⚠️ This budget requires {formData.budget.totalBudget > 25000 ? 'bishop' : 'leader'} approval
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Committee & Contacts Summary */}
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Committee & Contacts</h3>
          <button
            onClick={() => goToStep(5)}
            className="text-sm text-primary hover:text-primary-dark flex items-center"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div>
              <p className="text-sm text-gray-600">Committee Chair</p>
              <p className="text-sm font-medium text-gray-900">
                {formData.committee?.chair || 'Not assigned'}
              </p>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Total Committee Members</span>
            <span className="text-lg font-semibold text-gray-900">{totalCommitteeMembers}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Tasks Assigned</span>
            <span className="text-lg font-semibold text-gray-900">
              {formData.tasks?.length || 0}
            </span>
          </div>
        </div>
      </div>

      {/* Publishing Options Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Ready to Publish?</h4>
        <p className="text-sm text-blue-800 mb-3">
          Once published, your activity will be visible to permitted users and added to the organizational calendar.
        </p>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>✓ Committee members will be notified</li>
          <li>✓ Activity appears on dashboard and calendar</li>
          {formData.budget?.totalBudget > 10000 && (
            <li>⚠️ Budget will be sent for approval</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Step6ReviewPublish;
