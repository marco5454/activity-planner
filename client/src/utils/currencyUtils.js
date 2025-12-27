/**
 * Currency Utility Functions for Philippine Peso (₱)
 * 
 * All monetary values in Activity Planner are in Philippine Peso (PHP)
 * Format: ₱1,500.00 (prefix, comma separators, 2 decimal places)
 */

/**
 * Format a number to Philippine Peso currency string
 * @param {number} amount - The amount to format
 * @returns {string} Formatted peso string (e.g., "₱1,500.00")
 */
export const formatPeso = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '₱0.00';
  }

  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numAmount);
};

// Alias for compatibility with components expecting `formatCurrency`
export const formatCurrency = formatPeso;

/**
 * Parse a peso string to number
 * @param {string} pesoString - The peso string to parse (e.g., "₱1,500.00" or "1500.00")
 * @returns {number} Parsed number value
 */
export const parsePeso = (pesoString) => {
  if (!pesoString) return 0;
  
  // Remove ₱ symbol, currency code, commas, and spaces
  const cleanString = pesoString
    .toString()
    .replace(/₱|PHP|,|\s/g, '')
    .trim();
  
  const parsed = parseFloat(cleanString);
  return isNaN(parsed) ? 0 : parsed;
};

/**
 * Validate if a peso amount is valid
 * @param {number|string} amount - The amount to validate
 * @returns {boolean} True if valid peso amount
 */
export const isValidPeso = (amount) => {
  const numAmount = typeof amount === 'string' ? parsePeso(amount) : amount;
  
  // Must be a number, non-negative, and within reasonable range
  return !isNaN(numAmount) && 
         numAmount >= 0 && 
         numAmount <= 999999.99;
};

/**
 * Calculate variance between actual and estimated amounts
 * @param {number} actual - Actual amount spent
 * @param {number} estimated - Estimated/budgeted amount
 * @returns {number} Variance (positive = over budget, negative = under budget)
 */
export const calculateVariance = (actual, estimated) => {
  const actualNum = typeof actual === 'string' ? parsePeso(actual) : actual;
  const estimatedNum = typeof estimated === 'string' ? parsePeso(estimated) : estimated;
  
  return actualNum - estimatedNum;
};

/**
 * Calculate percentage of part from total
 * @param {number} part - Part amount
 * @param {number} total - Total amount
 * @returns {number} Percentage (0-100)
 */
export const calculatePercentage = (part, total) => {
  const partNum = typeof part === 'string' ? parsePeso(part) : part;
  const totalNum = typeof total === 'string' ? parsePeso(total) : total;
  
  if (totalNum === 0) return 0;
  
  const percentage = (partNum / totalNum) * 100;
  return Math.round(percentage * 100) / 100; // Round to 2 decimal places
};

/**
 * Format large amounts with K/M suffix for compact display
 * @param {number} amount - The amount to format
 * @returns {string} Compact formatted string (e.g., "₱150K" or "₱1.5M")
 */
export const formatCompactPeso = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '₱0';
  }

  const numAmount = typeof amount === 'string' ? parsePeso(amount) : amount;
  
  if (numAmount >= 1000000) {
    // Millions
    return `₱${(numAmount / 1000000).toFixed(1)}M`;
  } else if (numAmount >= 1000) {
    // Thousands
    return `₱${(numAmount / 1000).toFixed(1)}K`;
  } else {
    // Less than 1000
    return formatPeso(numAmount);
  }
};

/**
 * Format amount as input value (without currency symbol, but with decimals)
 * @param {number} amount - The amount to format
 * @returns {string} Formatted input value (e.g., "1500.00")
 */
export const formatPesoInput = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return '';
  }

  const numAmount = typeof amount === 'string' ? parsePeso(amount) : amount;
  return numAmount.toFixed(2);
};

/**
 * Add comma separators to a number string as user types
 * @param {string} value - The input value
 * @returns {string} Formatted value with commas
 */
export const formatInputWithCommas = (value) => {
  if (!value) return '';
  
  // Remove all non-digit and non-decimal characters
  let cleaned = value.replace(/[^\d.]/g, '');
  
  // Ensure only one decimal point
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    cleaned = parts[0] + '.' + parts.slice(1).join('');
  }
  
  // Split into integer and decimal parts
  const [integerPart, decimalPart] = cleaned.split('.');
  
  // Add commas to integer part
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
  // Reconstruct with decimal part if exists
  return decimalPart !== undefined 
    ? `${formattedInteger}.${decimalPart.slice(0, 2)}`
    : formattedInteger;
};

/**
 * Get color class for budget status
 * @param {number} actual - Actual amount
 * @param {number} estimated - Estimated amount
 * @returns {string} Tailwind color class
 */
export const getBudgetStatusColor = (actual, estimated) => {
  const variance = calculateVariance(actual, estimated);
  const percentageOver = calculatePercentage(variance, estimated);
  
  if (variance <= 0) {
    // Under or on budget
    return 'text-green-600';
  } else if (percentageOver <= 10) {
    // Slightly over budget (within 10%)
    return 'text-amber-600';
  } else {
    // Significantly over budget
    return 'text-red-600';
  }
};

/**
 * Get budget status text
 * @param {number} actual - Actual amount
 * @param {number} estimated - Estimated amount
 * @returns {string} Status text
 */
export const getBudgetStatusText = (actual, estimated) => {
  const variance = calculateVariance(actual, estimated);
  
  if (variance < 0) {
    return `Under budget by ${formatPeso(Math.abs(variance))}`;
  } else if (variance > 0) {
    return `Over budget by ${formatPeso(variance)}`;
  } else {
    return 'On budget';
  }
};

/**
 * Calculate total from array of amounts
 * @param {Array<number|string>} amounts - Array of amounts to sum
 * @returns {number} Total sum
 */
export const calculateTotal = (amounts) => {
  if (!Array.isArray(amounts)) return 0;
  
  return amounts.reduce((total, amount) => {
    const numAmount = typeof amount === 'string' ? parsePeso(amount) : amount;
    return total + (isNaN(numAmount) ? 0 : numAmount);
  }, 0);
};

/**
 * Round to nearest centavo (2 decimal places) using banker's rounding
 * @param {number} amount - Amount to round
 * @returns {number} Rounded amount
 */
export const roundToCentavo = (amount) => {
  return Math.round(amount * 100) / 100;
};

/**
 * Convert amount to centavos (for database storage to avoid floating point errors)
 * @param {number} peso - Amount in pesos
 * @returns {number} Amount in centavos
 */
export const pesoToCentavos = (peso) => {
  return Math.round(peso * 100);
};

/**
 * Convert centavos to peso (for display from database)
 * @param {number} centavos - Amount in centavos
 * @returns {number} Amount in pesos
 */
export const centavosToPeso = (centavos) => {
  return centavos / 100;
};

export default {
  formatPeso,
  parsePeso,
  isValidPeso,
  calculateVariance,
  calculatePercentage,
  formatCompactPeso,
  formatPesoInput,
  formatInputWithCommas,
  getBudgetStatusColor,
  getBudgetStatusText,
  calculateTotal,
  roundToCentavo,
  pesoToCentavos,
  centavosToPeso
};
