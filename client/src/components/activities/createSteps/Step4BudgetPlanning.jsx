import { useState, useEffect } from 'react';
import { DollarSign, Plus, X, Info, PieChart } from 'lucide-react';
import CurrencyInput from '../../common/CurrencyInput';
import { formatPeso, calculateTotal, formatCompactPeso } from '../../../utils/currencyUtils';

const DEFAULT_CATEGORIES = [
  'Food & Refreshments',
  'Transportation',
  'Venue/Facility Rental',
  'Supplies & Materials',
  'Decorations',
  'Equipment Rental',
  'Entertainment/Speakers',
  'Printing & Publications',
  'Awards & Prizes',
  'Miscellaneous'
];

const FUNDING_SOURCES = [
  'Organizational Budget',
  'Ward Budget',
  'Participant Contributions',
  'Fundraiser',
  'Combination'
];

const Step4BudgetPlanning = ({ formData, updateFormData }) => {
  const handleBudgetChange = (field, value) => {
    const budget = formData.budget || {};
    updateFormData({ budget: { ...budget, [field]: value } });
  };

  const addCategory = () => {
    const budget = formData.budget || {};
    const categories = budget.categories || [];
    handleBudgetChange('categories', [...categories, {
      name: '',
      customName: '',
      estimated: 0,
      description: '',
      lineItems: []
    }]);
  };

  const updateCategory = (index, field, value) => {
    const budget = formData.budget || {};
    const categories = [...(budget.categories || [])];
    categories[index] = { ...categories[index], [field]: value };
    
    // Recalculate total estimated
    const totalEstimated = calculateTotal(categories.map(c => c.estimated));
    handleBudgetChange('categories', categories);
    handleBudgetChange('totalEstimated', totalEstimated);
  };

  const removeCategory = (index) => {
    const budget = formData.budget || {};
    const categories = [...(budget.categories || [])];
    categories.splice(index, 1);
    const totalEstimated = calculateTotal(categories.map(c => c.estimated));
    handleBudgetChange('categories', categories);
    handleBudgetChange('totalEstimated', totalEstimated);
  };

  const initializeDefaultCategories = () => {
    const categories = DEFAULT_CATEGORIES.map(name => ({
      name,
      customName: '',
      estimated: 0,
      description: '',
      lineItems: []
    }));
    handleBudgetChange('categories', categories);
  };

  useEffect(() => {
    if (!formData.budget?.categories || formData.budget.categories.length === 0) {
      initializeDefaultCategories();
    }
  }, []);

  const getApprovalMessage = () => {
    const total = formData.budget?.totalBudget || 0;
    if (total > 25000) {
      return {
        level: 'Bishop',
        message: 'This budget requires bishop approval',
        color: 'text-red-600 bg-red-50 border-red-200'
      };
    } else if (total > 10000) {
      return {
        level: 'Leader',
        message: 'This budget requires leader approval',
        color: 'text-amber-600 bg-amber-50 border-amber-200'
      };
    } else {
      return {
        level: 'None',
        message: 'No additional approval required',
        color: 'text-green-600 bg-green-50 border-green-200'
      };
    }
  };

  const approvalInfo = getApprovalMessage();
  const totalEstimated = formData.budget?.totalEstimated || 0;
  const totalBudget = formData.budget?.totalBudget || 0;
  const budgetRemaining = totalBudget - totalEstimated;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-navy mb-2">Budget Planning</h2>
        <p className="text-sm text-gray-600">
          Create a detailed budget breakdown in Philippine Peso (₱)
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

      {/* Budget Status Info */}
      <div className={`flex items-start p-3 border rounded-md ${approvalInfo.color}`}>
        <Info className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium">{approvalInfo.message}</p>
          {approvalInfo.level !== 'None' && (
            <p className="text-xs mt-1 opacity-90">
              Activities over ₱{approvalInfo.level === 'Bishop' ? '25,000' : '10,000'} require {approvalInfo.level.toLowerCase()} approval before proceeding.
            </p>
          )}
        </div>
      </div>

      {/* Budget Summary Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-600 mb-1">Total Budget</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatPeso(totalBudget)}
          </p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-600 mb-1">Allocated</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatPeso(totalEstimated)}
          </p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-600 mb-1">Remaining</p>
          <p className={`text-lg font-semibold ${budgetRemaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
            {formatPeso(budgetRemaining)}
          </p>
        </div>
      </div>

      {/* Budget Categories */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Budget Breakdown by Category <span className="text-red-500">*</span>
        </label>
        <div className="space-y-3">
          {(formData.budget?.categories || []).map((category, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 mr-3">
                  {category.name ? (
                    <p className="text-sm font-medium text-gray-900">{category.name}</p>
                  ) : (
                    <input
                      type="text"
                      value={category.customName || ''}
                      onChange={(e) => updateCategory(index, 'customName', e.target.value)}
                      placeholder="Custom category name"
                      className="input w-full"
                    />
                  )}
                </div>
                <button
                  onClick={() => removeCategory(index)}
                  className="text-red-600 hover:bg-red-50 p-1 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <CurrencyInput
                label="Estimated Cost"
                value={category.estimated || 0}
                onChange={(value) => updateCategory(index, 'estimated', value)}
                max={totalBudget}
              />
              
              <textarea
                value={category.description || ''}
                onChange={(e) => updateCategory(index, 'description', e.target.value)}
                placeholder="Description (optional)"
                maxLength={150}
                rows={2}
                className="input w-full resize-none mt-2"
              />
              
              {/* Progress bar showing % of total */}
              {totalBudget > 0 && category.estimated > 0 && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>{((category.estimated / totalBudget) * 100).toFixed(1)}% of total</span>
                    <span>{formatPeso(category.estimated)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${Math.min((category.estimated / totalBudget) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={addCategory}
          className="btn-tertiary mt-3"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Custom Category
        </button>
      </div>

      {/* Funding Source */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Funding Source <span className="text-gray-500">(Optional)</span>
        </label>
        <select
          value={formData.budget?.fundingSource || 'Organizational Budget'}
          onChange={(e) => handleBudgetChange('fundingSource', e.target.value)}
          className="input w-full"
        >
          {FUNDING_SOURCES.map(source => (
            <option key={source} value={source}>{source}</option>
          ))}
        </select>
        
        {formData.budget?.fundingSource === 'Participant Contributions' && (
          <CurrencyInput
            label="Cost per Person"
            value={formData.budget?.costPerPerson || 0}
            onChange={(value) => handleBudgetChange('costPerPerson', value)}
            className="mt-3"
          />
        )}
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
