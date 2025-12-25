import { useState } from 'react';
import { Target, Plus, X } from 'lucide-react';

const EXPECTED_OUTCOMES = [
  'Strengthened faith and testimony',
  'Improved relationships and unity',
  'Service opportunities',
  'Skill development',
  'Spiritual knowledge',
  'Fun and recreation',
  'Other'
];

const Step2GoalsPurpose = ({ formData, updateFormData }) => {
  const [scriptureInput, setScriptureInput] = useState('');

  const handleGoalsChange = (field, value) => {
    const goals = formData.goals || {};
    updateFormData({ goals: { ...goals, [field]: value } });
  };

  const addSecondaryGoal = () => {
    const goals = formData.goals || {};
    const secondary = goals.secondary || [];
    if (secondary.length < 3) {
      handleGoalsChange('secondary', [...secondary, '']);
    }
  };

  const updateSecondaryGoal = (index, value) => {
    const goals = formData.goals || {};
    const secondary = [...(goals.secondary || [])];
    secondary[index] = value;
    handleGoalsChange('secondary', secondary);
  };

  const removeSecondaryGoal = (index) => {
    const goals = formData.goals || {};
    const secondary = [...(goals.secondary || [])];
    secondary.splice(index, 1);
    handleGoalsChange('secondary', secondary);
  };

  const addScripture = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (scriptureInput.trim()) {
        const goals = formData.goals || {};
        const refs = goals.scripturalReferences || [];
        handleGoalsChange('scripturalReferences', [...refs, scriptureInput.trim()]);
        setScriptureInput('');
      }
    }
  };

  const removeScripture = (index) => {
    const goals = formData.goals || {};
    const refs = [...(goals.scripturalReferences || [])];
    refs.splice(index, 1);
    handleGoalsChange('scripturalReferences', refs);
  };

  const toggleOutcome = (outcome) => {
    const goals = formData.goals || {};
    const outcomes = goals.expectedOutcomes || [];
    if (outcomes.includes(outcome)) {
      handleGoalsChange('expectedOutcomes', outcomes.filter(o => o !== outcome));
    } else {
      handleGoalsChange('expectedOutcomes', [...outcomes, outcome]);
    }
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
          Think about the spiritual or social outcome you hope to achieve ({(formData.goals?.primary || '').length}/300)
        </p>
      </div>

      {/* Secondary Goals */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Goals <span className="text-gray-500">(Optional, max 3)</span>
        </label>
        {(formData.goals?.secondary || []).map((goal, index) => (
          <div key={index} className="flex items-center space-x-2 mb-2">
            <input
              type="text"
              value={goal}
              onChange={(e) => updateSecondaryGoal(index, e.target.value)}
              placeholder={`Goal ${index + 2}...`}
              maxLength={150}
              className="input flex-1"
            />
            <button
              onClick={() => removeSecondaryGoal(index)}
              className="p-2 text-red-600 hover:bg-red-50 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        ))}
        {(formData.goals?.secondary || []).length < 3 && (
          <button
            onClick={addSecondaryGoal}
            className="btn-tertiary text-sm"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Goal
          </button>
        )}
      </div>

      {/* Alignment with Theme */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          How does this align with the current ward or organizational theme? <span className="text-gray-500">(Optional)</span>
        </label>
        <textarea
          value={formData.goals?.alignmentWithTheme || ''}
          onChange={(e) => handleGoalsChange('alignmentWithTheme', e.target.value)}
          placeholder="e.g., This service activity aligns with our theme 'Love One Another'"
          maxLength={200}
          rows={2}
          className="input w-full resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          {(formData.goals?.alignmentWithTheme || '').length}/200 characters
        </p>
      </div>

      {/* Scriptural References */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Scriptural References or Principles <span className="text-gray-500">(Optional)</span>
        </label>
        <input
          type="text"
          value={scriptureInput}
          onChange={(e) => setScriptureInput(e.target.value)}
          onKeyDown={addScripture}
          placeholder="e.g., John 13:34-35, Mosiah 2:17 (Press Enter to add)"
          className="input w-full"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {(formData.goals?.scripturalReferences || []).map((scripture, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 bg-light-blue text-primary rounded-full text-sm"
            >
              {scripture}
              <button
                onClick={() => removeScripture(index)}
                className="ml-2 hover:text-navy"
              >
                <X className="w-4 h-4" />
              </button>
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Add any scriptures that inspire this activity. Press Enter or comma to add.
        </p>
      </div>

      {/* Expected Outcomes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What do you hope participants will gain? <span className="text-gray-500">(Optional)</span>
        </label>
        <div className="space-y-2">
          {EXPECTED_OUTCOMES.map(outcome => (
            <label key={outcome} className="flex items-center">
              <input
                type="checkbox"
                checked={(formData.goals?.expectedOutcomes || []).includes(outcome)}
                onChange={() => toggleOutcome(outcome)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">{outcome}</span>
            </label>
          ))}
        </div>
        {(formData.goals?.expectedOutcomes || []).includes('Other') && (
          <input
            type="text"
            value={formData.goals?.outcomeOther || ''}
            onChange={(e) => handleGoalsChange('outcomeOther', e.target.value)}
            placeholder="Please specify..."
            className="input w-full mt-2"
          />
        )}
      </div>
    </div>
  );
};

export default Step2GoalsPurpose;
