import { Target } from 'lucide-react';

const Step2GoalsPurpose = ({ formData, updateFormData }) => {

  const handleGoalsChange = (field, value) => {
    const goals = formData.goals || {};
    updateFormData({ goals: { ...goals, [field]: value } });
  };

  return (
    <div className="space-y-6">
      {/* Inspirational Header */}
      <div className="bg-gradient-to-r from-light-blue to-white p-6 rounded-lg border border-primary border-opacity-20">
        <div className="flex items-start">
          <Target className="w-8 h-8 text-primary mr-3 flex-shrink-0" />
          <div>
            <h2 className="text-2xl font-light text-navy mb-2">Goals & Purpose</h2>
            <p className="text-sm text-gray-700 italic">
              "Where there is no vision, the people perish" - Proverbs 29:18
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Define the spiritual and practical objectives for this activity
            </p>
          </div>
        </div>
      </div>

      {/* Primary Goal */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          What is the main purpose of this activity? <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.goals?.primary || ''}
          onChange={(e) => handleGoalsChange('primary', e.target.value)}
          placeholder="e.g., To strengthen faith through service, to build unity among youth..."
          maxLength={300}
          rows={3}
          className="input w-full resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Keep it short—what is the single outcome you care about? ({(formData.goals?.primary || '').length}/300)
        </p>
      </div>
    </div>
  );
};

export default Step2GoalsPurpose;
