import { useState } from 'react';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const ACTIVITY_TYPES = [
  'Social & Recreation',
  'Service Project',
  'Spiritual Enrichment',
  'Educational Workshop',
  'Sports & Athletics',
  'Cultural Celebration'
];

const Step1BasicDetails = ({ formData, updateFormData }) => {
  const [errors, setErrors] = useState({});
  const [charCounts, setCharCounts] = useState({
    title: formData.title?.length || 0,
    description: formData.description?.length || 0
  });

  const handleChange = (field, value) => {
    updateFormData({ [field]: value });
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    
    // Update character count
    if (field === 'title' || field === 'description') {
      setCharCounts(prev => ({ ...prev, [field]: value.length }));
    }
  };

  const handleVenueChange = (field, value) => {
    const venue = formData.venue || { name: '', address: '' };
    handleChange('venue', { ...venue, [field]: value });
  };

  const formatDateDisplay = () => {
    if (!formData.date) return '';
    const date = new Date(formData.date);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-navy mb-2">Basic Details</h2>
        <p className="text-sm text-gray-600">
          Just the essentials to get this activity on the calendar
        </p>
      </div>

      {/* Activity Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Activity Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.title || ''}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="e.g., Young Women Beach Clean-up & Devotional"
          maxLength={100}
          className="input w-full"
        />
        <div className="mt-1 flex justify-between items-center">
          <p className="text-xs text-gray-500">
            Choose a clear, descriptive name that others will easily recognize
          </p>
          <span className="text-xs text-gray-400">{charCounts.title}/100</span>
        </div>
        {errors.title && <p className="text-sm text-red-600 mt-1">{errors.title}</p>}
      </div>

      {/* Activity Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Activity Type <span className="text-gray-500">(optional)</span>
        </label>
        <select
          value={formData.activityType || ''}
          onChange={(e) => handleChange('activityType', e.target.value)}
          className="input w-full"
        >
          <option value="">Select activity type...</option>
          {ACTIVITY_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">Optional label to group similar activities.</p>
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Calendar className="inline w-4 h-4 mr-1" />
            Activity Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.date || ''}
            onChange={(e) => handleChange('date', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            max={new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0]}
            className="input w-full"
          />
          {formData.date && (
            <p className="text-xs text-gray-600 mt-1">
              {formatDateDisplay()}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Clock className="inline w-4 h-4 mr-1" />
            Start Time <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            value={formData.startTime || '09:00'}
            onChange={(e) => handleChange('startTime', e.target.value)}
            className="input w-full"
          />
        </div>
      </div>

      {/* Venue/Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <MapPin className="inline w-4 h-4 mr-1" />
          Venue or Location <span className="text-gray-500">(optional)</span>
        </label>
        <input
          type="text"
          value={formData.venue?.name || ''}
          onChange={(e) => handleVenueChange('name', e.target.value)}
          placeholder="e.g., Church Cultural Hall, Bonifacio Park, Manila Bay"
          maxLength={200}
          className="input w-full"
        />
        <p className="text-xs text-gray-500 mt-1">Optional address or meeting place.</p>
      </div>

      {/* Expected Attendance */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <Users className="inline w-4 h-4 mr-1" />
          Expected Attendance <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            min="1"
            max="500"
            value={formData.expectedAttendance || 15}
            onChange={(e) => handleChange('expectedAttendance', parseInt(e.target.value))}
            className="input w-32"
          />
          <span className="text-sm text-gray-600">people</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Estimate how many people will participate
        </p>
      </div>

      {/* Activity Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Activity Description <span className="text-gray-500">(optional)</span>
        </label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Provide additional details about this activity..."
          maxLength={500}
          rows={4}
          className="input w-full resize-none"
          onFocus={(e) => e.target.rows = 8}
          onBlur={(e) => e.target.rows = 4}
        />
        <div className="mt-1 flex justify-between items-center">
          <p className="text-xs text-gray-500">
            Describe the activity's purpose, what to expect, and any special instructions
          </p>
          <span className="text-xs text-gray-400">{charCounts.description}/500</span>
        </div>
      </div>
    </div>
  );
};

export default Step1BasicDetails;
