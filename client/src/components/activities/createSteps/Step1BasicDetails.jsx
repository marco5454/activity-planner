import { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Info } from 'lucide-react';

const AUDIENCE_OPTIONS = [
  { value: 'YW', label: 'Young Women (12-18 years)', color: 'yw' },
  { value: 'YM', label: 'Young Men (12-18 years)', color: 'ym' },
  { value: 'RS', label: 'Relief Society (Adult Women)', color: 'rs' },
  { value: 'EQ', label: 'Elders Quorum (Adult Men)', color: 'eq' },
  { value: 'Primary', label: 'Primary (Children 3-11 years)', color: 'primary-org' },
  { value: 'SA', label: 'Single Adults (18-30+ years)', color: 'sa' },
  { value: 'Ward-Wide', label: 'Ward-Wide (All Members)', color: 'ward' }
];

const ACTIVITY_TYPES = [
  'Social & Recreation',
  'Service Project',
  'Spiritual Enrichment',
  'Educational Workshop',
  'Sports & Athletics',
  'Cultural Celebration',
  'Combined Activity',
  'Other'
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

  const handleAudienceToggle = (audience) => {
    const current = formData.targetAudience || [];
    
    if (audience === 'Ward-Wide') {
      // If Ward-Wide is selected, only keep Ward-Wide
      handleChange('targetAudience', ['Ward-Wide']);
    } else {
      // Remove Ward-Wide if selecting specific audience
      const filtered = current.filter(a => a !== 'Ward-Wide');
      
      if (filtered.includes(audience)) {
        handleChange('targetAudience', filtered.filter(a => a !== audience));
      } else {
        handleChange('targetAudience', [...filtered, audience]);
      }
    }
  };

  const handleDurationChange = (type, value) => {
    const duration = formData.duration || { hours: 0, minutes: 0 };
    handleChange('duration', { ...duration, [type]: parseInt(value) || 0 });
  };

  const handleVenueChange = (field, value) => {
    const venue = formData.venue || { name: '', address: '' };
    handleChange('venue', { ...venue, [field]: value });
  };

  // Calculate if date is less than 2 weeks away
  const isShortNotice = () => {
    if (!formData.date) return false;
    const twoWeeksFromNow = new Date();
    twoWeeksFromNow.setDate(twoWeeksFromNow.getDate() + 14);
    return new Date(formData.date) < twoWeeksFromNow;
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
          Let's start with the essential information about your activity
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

      {/* Target Audience */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Target Audience <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AUDIENCE_OPTIONS.map(option => (
            <label
              key={option.value}
              className={`
                flex items-center p-3 border-2 rounded-md cursor-pointer transition-all
                ${(formData.targetAudience || []).includes(option.value)
                  ? `border-${option.color} bg-${option.color} bg-opacity-10`
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <input
                type="checkbox"
                checked={(formData.targetAudience || []).includes(option.value)}
                onChange={() => handleAudienceToggle(option.value)}
                className="mr-3"
              />
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
        </div>
        {errors.targetAudience && (
          <p className="text-sm text-red-600 mt-1">{errors.targetAudience}</p>
        )}
      </div>

      {/* Activity Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Activity Type <span className="text-red-500">*</span>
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
        {formData.activityType === 'Other' && (
          <input
            type="text"
            value={formData.activityTypeOther || ''}
            onChange={(e) => handleChange('activityTypeOther', e.target.value)}
            placeholder="Please specify..."
            className="input w-full mt-2"
          />
        )}
        <p className="text-xs text-gray-500 mt-1">
          This helps categorize your activity for reporting and planning
        </p>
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

      {/* Short Notice Warning */}
      {isShortNotice() && (
        <div className="flex items-start p-3 bg-amber-50 border border-amber-200 rounded-md">
          <Info className="w-5 h-5 text-amber-600 mr-2 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800">Short Notice</p>
            <p className="text-xs text-amber-700 mt-1">
              This activity is scheduled soon. Ensure adequate preparation time.
            </p>
          </div>
        </div>
      )}

      {/* Duration */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Estimated Duration <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <input
              type="number"
              min="0"
              max="12"
              value={formData.duration?.hours || 0}
              onChange={(e) => handleDurationChange('hours', e.target.value)}
              className="input w-20 text-center"
            />
            <span className="ml-2 text-sm text-gray-600">Hours</span>
          </div>
          <div className="flex items-center">
            <select
              value={formData.duration?.minutes || 0}
              onChange={(e) => handleDurationChange('minutes', e.target.value)}
              className="input w-20"
            >
              <option value="0">0</option>
              <option value="15">15</option>
              <option value="30">30</option>
              <option value="45">45</option>
            </select>
            <span className="ml-2 text-sm text-gray-600">Minutes</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Total: {formData.duration?.hours || 0} hours {formData.duration?.minutes || 0} minutes
        </p>
      </div>

      {/* Venue/Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          <MapPin className="inline w-4 h-4 mr-1" />
          Venue or Location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.venue?.name || ''}
          onChange={(e) => handleVenueChange('name', e.target.value)}
          placeholder="e.g., Church Cultural Hall, Bonifacio Park, Manila Bay"
          maxLength={200}
          className="input w-full"
        />
        <input
          type="text"
          value={formData.venue?.address || ''}
          onChange={(e) => handleVenueChange('address', e.target.value)}
          placeholder="Full address (optional)"
          className="input w-full mt-2"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter the full address or location name
        </p>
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
          Activity Description <span className="text-gray-500">(Optional but Recommended)</span>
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
