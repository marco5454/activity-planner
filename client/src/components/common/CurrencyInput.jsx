import { useState, useEffect } from 'react';
import { formatInputWithCommas, parsePeso, isValidPeso } from '../../utils/currencyUtils';

/**
 * CurrencyInput Component
 * 
 * Reusable input component for Philippine Peso currency entry
 * Features: ₱ prefix, auto-formatting, validation, comma separators
 * 
 * @param {string} label - Input label text
 * @param {number} value - Current value in pesos
 * @param {function} onChange - Callback function(value) when value changes
 * @param {string} error - Error message to display
 * @param {string} helpText - Help text below input
 * @param {boolean} required - Whether field is required
 * @param {number} min - Minimum value (default: 0)
 * @param {number} max - Maximum value (default: 999999.99)
 * @param {string} placeholder - Placeholder text (default: "₱0.00")
 * @param {boolean} disabled - Whether input is disabled
 * @param {string} className - Additional CSS classes
 */
const CurrencyInput = ({
  label,
  value = 0,
  onChange,
  error,
  helpText,
  required = false,
  min = 0,
  max = 999999.99,
  placeholder = '0.00',
  disabled = false,
  className = '',
  name = 'currency'
}) => {
  const [displayValue, setDisplayValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Initialize and update display value when value prop changes
  useEffect(() => {
    if (value !== null && value !== undefined && value !== '') {
      const numValue = typeof value === 'string' ? parsePeso(value) : value;
      if (!isFocused) {
        setDisplayValue(formatInputWithCommas(numValue.toFixed(2)));
      }
    } else if (!isFocused) {
      setDisplayValue('');
    }
  }, [value, isFocused]);

  const handleChange = (e) => {
    const inputValue = e.target.value;
    
    // Allow empty input
    if (inputValue === '') {
      setDisplayValue('');
      onChange(0);
      return;
    }

    // Remove commas for processing
    const cleanValue = inputValue.replace(/,/g, '');
    
    // Validate input (only numbers and one decimal point)
    if (!/^\d*\.?\d{0,2}$/.test(cleanValue)) {
      return; // Don't update if invalid format
    }

    // Update display with formatted value
    setDisplayValue(formatInputWithCommas(inputValue));

    // Parse to number and validate range
    const numValue = parseFloat(cleanValue);
    if (!isNaN(numValue)) {
      if (numValue >= min && numValue <= max) {
        onChange(numValue);
      }
    } else if (cleanValue === '' || cleanValue === '.') {
      onChange(0);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    // Remove commas when focused for easier editing
    if (displayValue) {
      setDisplayValue(displayValue.replace(/,/g, ''));
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    
    // Format with commas and ensure 2 decimal places
    if (displayValue) {
      const numValue = parseFloat(displayValue.replace(/,/g, ''));
      if (!isNaN(numValue)) {
        setDisplayValue(formatInputWithCommas(numValue.toFixed(2)));
        // Validate final value
        if (!isValidPeso(numValue) || numValue < min || numValue > max) {
          // Reset to last valid value or 0
          onChange(0);
          setDisplayValue('');
        }
      }
    }
  };

  const handleKeyDown = (e) => {
    // Prevent entering invalid characters
    const invalidKeys = ['e', 'E', '+', '-'];
    if (invalidKeys.includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className={`currency-input-wrapper ${className}`}>
      {label && (
        <label 
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {/* Peso Symbol Prefix */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-500 text-base font-medium">₱</span>
        </div>

        {/* Input Field */}
        <input
          type="text"
          id={name}
          name={name}
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            block w-full pl-8 pr-3 py-2
            border rounded-md
            text-base text-gray-900
            placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
            disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
            ${error ? 'border-red-500' : 'border-gray-300'}
            ${disabled ? 'bg-gray-50' : 'bg-white'}
          `}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${name}-error` : helpText ? `${name}-help` : undefined}
        />
      </div>

      {/* Help Text */}
      {helpText && !error && (
        <p id={`${name}-help`} className="mt-1 text-sm text-gray-500">
          {helpText}
        </p>
      )}

      {/* Error Message */}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Range Hint */}
      {!error && !helpText && (min > 0 || max < 999999.99) && (
        <p className="mt-1 text-xs text-gray-400">
          Range: ₱{min.toFixed(2)} - ₱{max.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      )}
    </div>
  );
};

export default CurrencyInput;
