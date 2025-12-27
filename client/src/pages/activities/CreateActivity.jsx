import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Save, X, Check } from 'lucide-react';
import Step1BasicDetails from '../../components/activities/createSteps/Step1BasicDetails';
import Step2GoalsPurpose from '../../components/activities/createSteps/Step2GoalsPurpose';
import Step3ProgramSchedule from '../../components/activities/createSteps/Step3ProgramSchedule';
import Step4BudgetPlanning from '../../components/activities/createSteps/Step4BudgetPlanning';
import Step5CommitteeContacts from '../../components/activities/createSteps/Step5CommitteeContacts';
import Step6ReviewPublish from '../../components/activities/createSteps/Step6ReviewPublish';

// Remove empty strings/arrays/objects to avoid backend validation on blank values
const cleanPayload = (value) => {
  if (Array.isArray(value)) {
    const cleaned = value
      .map(cleanPayload)
      .filter(v => v !== undefined && v !== null && (typeof v !== 'string' || v.trim() !== ''));
    return cleaned.length ? cleaned : undefined;
  }

  if (value && typeof value === 'object' && !(value instanceof Date)) {
    const entries = Object.entries(value)
      .map(([k, v]) => [k, cleanPayload(v)])
      .filter(([, v]) => v !== undefined && v !== null && (typeof v !== 'string' || v.trim() !== ''));
    if (!entries.length) return undefined;
    return Object.fromEntries(entries);
  }

  if (typeof value === 'string') {
    return value.trim() === '' ? undefined : value.trim();
  }

  return value;
};

const STEPS = [
  { id: 1, name: 'Basic Details', shortName: 'Details' },
  { id: 2, name: 'Goals & Purpose', shortName: 'Goals' },
  { id: 3, name: 'Program & Schedule', shortName: 'Program' },
  { id: 4, name: 'Budget Planning', shortName: 'Budget' },
  { id: 5, name: 'Committee & Contacts', shortName: 'Committee' },
  { id: 6, name: 'Review & Publish', shortName: 'Review' }
];

const CreateActivity = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [activityId, setActivityId] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Form data state for all steps
  const [formData, setFormData] = useState({
    // Step 1: Basic Details
    title: '',
    activityType: '',
    date: null,
    startTime: '09:00',
    venue: { name: '', address: '' },
    expectedAttendance: 15,
    description: '',
    
    // Step 2: Goals & Purpose
    goals: {
      primary: '',
      focus: ''
    },
    
    // Step 3: Program & Schedule
    program: {
      overview: '',
      schedule: [],
      templateUsed: '',
      materials: [],
      documents: []
    },
    
    // Step 4: Budget Planning
    budget: {
      totalBudget: 0,
      budgetNotes: ''
    },
    
    // Step 5: Committee & Contacts
    committee: {
      chair: '',
      contact: ''
    },
    tasks: [],
    sharing: {
      viewPermissions: 'Committee Members Only'
    },
    
    // Metadata
    status: 'Draft'
  });

  // Auto-save functionality
  useEffect(() => {
    const autoSave = setInterval(() => {
      saveAsDraft(true); // Silent save
    }, 60000); // Every 60 seconds

    return () => clearInterval(autoSave);
  }, [formData]);

  const updateFormData = (stepData) => {
    setFormData(prev => ({ ...prev, ...stepData }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.title.trim().length >= 3 &&
               !!formData.date &&
               !!formData.startTime;
      case 2:
        return true; // make goals optional to speed up entry
      case 3:
        return true; // All optional
      case 4:
        return true; // keep budget optional; can fill later
      case 5:
        return true; // committee optional for faster setup
      case 6:
        return true; // Review step
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 6) {
        setCurrentStep(currentStep + 1);
        window.scrollTo(0, 0);
      }
    } else {
      alert('Please complete all required fields before continuing.');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const saveAsDraft = async (silent = false) => {
    try {
      // Create or update activity draft
      const payload = {
        ...formData,
        status: 'Draft',
        organization: formData.organization || 'Ward-Wide',
      };
      const cleanedPayload = cleanPayload(payload) || { status: 'Draft', organization: 'Ward-Wide' };
      let saved;
      if (!activityId) {
        saved = await (await import('../../services/activityService')).activityService.createActivity(cleanedPayload);
        setActivityId(saved._id);
      } else {
        saved = await (await import('../../services/activityService')).activityService.updateActivity(activityId, cleanedPayload);
      }
      setLastSaved(new Date());
      
      if (!silent) {
        alert('Activity saved as draft!');
        navigate('/activities');
      }
    } catch (error) {
      const serverMessage = error?.response?.data?.message;
      console.error('Error saving draft:', serverMessage || error);
      if (!silent) {
        alert(serverMessage || 'Failed to save draft. Please try again.');
      }
    }
  };

  const handleCancel = () => {
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    navigate('/activities');
  };

  const renderStep = () => {
    const stepProps = {
      formData,
      updateFormData,
      goToStep: setCurrentStep,
      activityId,
      setActivityId
    };

    switch (currentStep) {
      case 1:
        return <Step1BasicDetails {...stepProps} />;
      case 2:
        return <Step2GoalsPurpose {...stepProps} />;
      case 3:
        return <Step3ProgramSchedule {...stepProps} />;
      case 4:
        return <Step4BudgetPlanning {...stepProps} />;
      case 5:
        return <Step5CommitteeContacts {...stepProps} />;
      case 6:
        return <Step6ReviewPublish {...stepProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-navy">Create Activity</h1>
              <p className="mt-1 text-sm text-gray-500">
                Plan and organize your church activity in 6 easy steps
              </p>
            </div>
            {lastSaved && (
              <div className="text-sm text-gray-500">
                <Save className="inline w-4 h-4 mr-1" />
                Saved {lastSaved.toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav aria-label="Progress">
            <ol className="flex items-center justify-between">
              {STEPS.map((step, index) => (
                <li key={step.id} className="relative flex-1">
                  {/* Connecting Line */}
                  {index !== STEPS.length - 1 && (
                    <div className="absolute top-4 left-1/2 w-full h-0.5 -ml-2">
                      <div className={`h-full ${
                        currentStep > step.id ? 'bg-primary' : 'bg-gray-300'
                      }`} style={{ 
                        width: currentStep > step.id ? '100%' : '0%',
                        transition: 'width 0.3s ease'
                      }} />
                    </div>
                  )}

                  {/* Step Button */}
                  <button
                    onClick={() => {
                      if (step.id <= currentStep) {
                        setCurrentStep(step.id);
                      }
                    }}
                    className={`relative flex flex-col items-center group ${
                      step.id <= currentStep ? 'cursor-pointer' : 'cursor-not-allowed'
                    }`}
                  >
                    <span className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                      border-2 transition-all duration-200 z-10
                      ${currentStep > step.id
                        ? 'bg-primary border-primary text-white'
                        : currentStep === step.id
                        ? 'bg-primary border-primary text-white ring-4 ring-primary ring-opacity-20'
                        : 'bg-white border-gray-300 text-gray-500'
                      }
                      ${step.id <= currentStep && 'group-hover:ring-4 group-hover:ring-primary group-hover:ring-opacity-20'}
                    `}>
                      {currentStep > step.id ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        step.id
                      )}
                    </span>
                    <span className={`
                      mt-2 text-xs font-medium hidden sm:block
                      ${currentStep >= step.id ? 'text-primary' : 'text-gray-500'}
                    `}>
                      <span className="hidden md:inline">{step.name}</span>
                      <span className="md:hidden">{step.shortName}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className="btn-secondary flex items-center"
            
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>

          <button
            onClick={() => saveAsDraft(false)}
            className="btn-tertiary"
          >
            <Save className="w-4 h-4 mr-2" />
            Save as Draft
          </button>

          {currentStep < 6 ? (
            <button
              onClick={handleNext}
              className="btn-primary flex items-center"
            >
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={async () => {
                try {
                  // Ensure activity exists, then set status depending on approval
                  let effectiveId = activityId;
                  if (!activityId) {
                    const saved = await (await import('../../services/activityService')).activityService.createActivity({
                      ...(cleanPayload(formData) || {}),
                      status: 'Draft',
                      organization: formData.organization || 'Ward-Wide',
                    });
                    effectiveId = saved._id;
                    setActivityId(saved._id);
                  } else {
                    await (await import('../../services/activityService')).activityService.updateActivity(activityId, {
                      ...(cleanPayload(formData) || {}),
                      organization: formData.organization || 'Ward-Wide',
                    });
                    effectiveId = activityId;
                  }
                  const requiresApproval = (formData.budget?.totalBudget || 0) > 10000;
                  const status = requiresApproval ? 'Pending Approval' : 'Approved';
                  const updated = await (await import('../../services/activityService')).activityService.updateActivity(effectiveId, {
                    ...(cleanPayload(formData) || {}),
                    status,
                    organization: formData.organization || 'Ward-Wide',
                  });
                  alert(requiresApproval ? 'Activity submitted for approval.' : 'Activity published successfully!');
                  navigate(`/activities/${updated._id}`);
                } catch (e) {
                  const serverMessage = e?.response?.data?.message || e?.response?.data?.error;
                  const serverErrors = e?.response?.data?.errors;
                  console.error('Failed to publish:', serverMessage || e, serverErrors);
                  alert(serverMessage || 'Failed to publish activity.');
                }
              }}
            >
              Publish Activity
            </button>
          )}
        </div>

        {/* Cancel Link */}
        <div className="mt-4 text-center">
          <button
            onClick={handleCancel}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Discard this activity?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Your progress will be lost. Are you sure you want to cancel?
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="btn-secondary flex-1"
              >
                Continue Editing
              </button>
              <button
                onClick={confirmCancel}
                className="btn-primary flex-1 bg-red-600 hover:bg-red-700"
              >
                Yes, Discard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateActivity;
