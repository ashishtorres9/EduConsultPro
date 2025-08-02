// Nepal-specific formatting utilities

/**
 * Format currency in Nepalese Rupees (NPR)
 * @param amount - Amount to format
 * @param includeSymbol - Whether to include Rs. symbol
 * @returns Formatted currency string
 */
export const formatNPR = (amount: number, includeSymbol: boolean = true): string => {
  const formatted = new Intl.NumberFormat('en-NP', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  
  return includeSymbol ? `Rs. ${formatted}` : formatted;
};

/**
 * Format large NPR amounts with K/Lakh/Crore notation
 * @param amount - Amount to format
 * @returns Formatted currency string with suffix
 */
export const formatNPRCompact = (amount: number): string => {
  if (amount >= 10000000) { // 1 Crore
    return `Rs. ${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) { // 1 Lakh
    return `Rs. ${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) { // 1 Thousand
    return `Rs. ${(amount / 1000).toFixed(1)}K`;
  }
  return formatNPR(amount);
};

/**
 * Format percentage for Nepal context
 * @param value - Percentage value (0-100)
 * @returns Formatted percentage string
 */
export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

/**
 * Format dates in Nepal format (DD/MM/YYYY)
 * @param date - Date to format
 * @returns Formatted date string
 */
export const formatNepalDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-GB'); // DD/MM/YYYY format
};

/**
 * Format phone numbers in Nepal format
 * @param phone - Phone number to format
 * @returns Formatted phone string
 */
export const formatNepalPhone = (phone: string): string => {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, '');
  
  // Format based on Nepal mobile/landline patterns
  if (digits.length === 10 && digits.startsWith('9')) {
    // Mobile: 98X-XXX-XXXX
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  } else if (digits.length === 8) {
    // Landline: XX-XXXXXX
    return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  }
  
  return phone; // Return original if doesn't match pattern
};

/**
 * Commission calculation and formatting for education consultancy
 * @param amount - Base amount
 * @param rate - Commission rate (percentage)
 * @returns Object with commission details
 */
export const calculateCommission = (amount: number, rate: number) => {
  const commission = (amount * rate) / 100;
  const total = amount + commission;
  
  return {
    baseAmount: formatNPR(amount),
    commissionRate: formatPercentage(rate),
    commissionAmount: formatNPR(commission),
    totalAmount: formatNPR(total),
    raw: {
      baseAmount: amount,
      commission,
      total
    }
  };
};

/**
 * Student fee structure formatting for Nepal education context
 * @param fees - Fee breakdown object
 * @returns Formatted fee structure
 */
export const formatStudentFees = (fees: {
  tuitionFee?: number;
  applicationFee?: number;
  visaFee?: number;
  consultancyFee?: number;
  other?: number;
}) => {
  const total = Object.values(fees).reduce((sum, fee) => sum + (fee || 0), 0);
  
  return {
    tuitionFee: fees.tuitionFee ? formatNPR(fees.tuitionFee) : '-',
    applicationFee: fees.applicationFee ? formatNPR(fees.applicationFee) : '-',
    visaFee: fees.visaFee ? formatNPR(fees.visaFee) : '-',
    consultancyFee: fees.consultancyFee ? formatNPR(fees.consultancyFee) : '-',
    other: fees.other ? formatNPR(fees.other) : '-',
    total: formatNPR(total),
    totalCompact: formatNPRCompact(total)
  };
};

/**
 * Exchange rate formatting for foreign currency
 * @param amount - Amount in foreign currency
 * @param currency - Currency code (USD, AUD, etc.)
 * @param exchangeRate - NPR exchange rate
 * @returns Formatted currency conversion
 */
export const formatForeignCurrency = (
  amount: number, 
  currency: string, 
  exchangeRate: number
) => {
  const nprAmount = amount * exchangeRate;
  
  return {
    foreign: `${currency} ${amount.toLocaleString()}`,
    npr: formatNPR(nprAmount),
    nprCompact: formatNPRCompact(nprAmount),
    rate: `1 ${currency} = Rs. ${exchangeRate}`
  };
};