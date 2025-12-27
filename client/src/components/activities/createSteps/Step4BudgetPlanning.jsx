import { DollarSign } from 'lucide-react';
import CurrencyInput from '../../common/CurrencyInput';
import { formatPeso } from '../../../utils/currencyUtils';

const Step4BudgetPlanning = ({ formData, updateFormData }) => {
  const handleBudgetChange = (field, value) => {
    const budget = formData.budget || {};
    updateFormData({ budget: { ...budget, [field]: value } });
  };

  const totalBudget = formData.budget?.totalBudget || 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-navy mb-2">Budget Planning</h2>
        <p className="text-sm text-gray-600">
          Quick budget estimate in Philippine Peso (₱). You can add details later.
        </p>
      </div>

      {/* Total Budget */}
      <div className="p-6 bg-gradient-to-r from-primary to-navy rounded-lg text-white">
        <label className="block text-sm font-medium mb-2 opacity-90">
          Total Activity Budget <span className="text-yellow-300">*</span>
        </label>
        <div className="text-4xl font-light mb-2">
          {formatPeso(totalBudget)}
        </div>
        <CurrencyInput
          value={totalBudget}
          onChange={(value) => handleBudgetChange('totalBudget', value)}
          className="mt-3"
          max={500000}
          placeholder="0.00"
        />
      </div>

      {/* Budget Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Budget Notes and Assumptions <span className="text-gray-500">(Optional)</span>
        </label>
        <textarea
          value={formData.budget?.budgetNotes || ''}
          onChange={(e) => handleBudgetChange('budgetNotes', e.target.value)}
          placeholder="Any important notes about this budget..."
          maxLength={300}
          rows={3}
          className="input w-full resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Explain unusual costs, negotiated rates, donated items, etc. ({(formData.budget?.budgetNotes || '').length}/300)
        </p>
      </div>
    </div>
  );
};

export default Step4BudgetPlanning;
