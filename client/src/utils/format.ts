// Utility functions for Nepal-specific formatting

/**
 * Format Nepali currency (NPR)
 */
export function formatNPR(amount: number, showSymbol: boolean = true): string {
  if (amount === 0) return showSymbol ? 'Rs. 0' : '0';
  
  const formatted = amount.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  });
  
  return showSymbol ? `Rs. ${formatted}` : formatted;
}

/**
 * Format NPR in compact form (K, L, Cr)
 */
export function formatNPRCompact(amount: number): string {
  if (amount === 0) return 'Rs. 0';
  
  if (amount >= 10000000) { // 1 Crore
    return `Rs. ${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) { // 1 Lakh
    return `Rs. ${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) { // 1 Thousand
    return `Rs. ${(amount / 1000).toFixed(1)}K`;
  } else {
    return `Rs. ${amount}`;
  }
}

/**
 * Format Nepal date in BS (Bikram Sambat) or AD
 */
export function formatNepalDate(dateString: string, format: 'BS' | 'AD' = 'AD'): string {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  
  if (format === 'AD') {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } else {
    // For BS format, we'd need a proper BS conversion library
    // For now, return AD with BS indicator
    return `${date.toLocaleDateString('en-GB')} BS`;
  }
}

/**
 * Format Nepal phone number
 */
export function formatNepalPhone(phone: string): string {
  if (!phone) return 'N/A';
  
  // Remove any non-digits
  const digits = phone.replace(/\D/g, '');
  
  // Nepal mobile numbers are typically 10 digits starting with 98
  if (digits.length === 10 && digits.startsWith('98')) {
    return `+977-${digits}`;
  }
  
  // If already formatted with +977
  if (phone.startsWith('+977')) {
    return phone;
  }
  
  // Return as-is if doesn't match expected format
  return phone;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format time duration in Nepal time
 */
export function formatNepalTime(dateString: string): string {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  
  // Nepal is UTC+5:45
  const nepalTime = new Date(date.getTime() + (5 * 60 + 45) * 60 * 1000);
  
  return nepalTime.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Format student status for display
 */
export function formatStudentStatus(status: string): string {
  return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

/**
 * Calculate days until deadline
 */
export function daysUntilDeadline(dateString: string): number {
  if (!dateString) return 0;
  
  const deadline = new Date(dateString);
  const today = new Date();
  const diffTime = deadline.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
}

/**
 * Format academic year (Nepal follows different academic calendar)
 */
export function formatAcademicYear(year: number): string {
  return `${year}-${year + 1}`;
}

/**
 * Format IELTS/TOEFL scores
 */
export function formatTestScore(test: 'IELTS' | 'TOEFL', score: number): string {
  if (test === 'IELTS') {
    return `${score.toFixed(1)} IELTS`;
  } else {
    return `${Math.round(score)} TOEFL`;
  }
}

/**
 * Format university application deadlines
 */
export function formatDeadline(dateString: string, showUrgency: boolean = true): string {
  if (!dateString) return 'No deadline set';
  
  const daysLeft = daysUntilDeadline(dateString);
  const formattedDate = formatNepalDate(dateString);
  
  if (!showUrgency) return formattedDate;
  
  if (daysLeft < 0) {
    return `${formattedDate} (Overdue)`;
  } else if (daysLeft === 0) {
    return `${formattedDate} (Today!)`;
  } else if (daysLeft <= 7) {
    return `${formattedDate} (${daysLeft} days left)`;
  } else {
    return formattedDate;
  }
}

/**
 * Format consultation duration
 */
export function formatConsultationDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} minutes`;
  } else {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (remainingMinutes === 0) {
      return `${hours} hour${hours > 1 ? 's' : ''}`;
    } else {
      return `${hours}h ${remainingMinutes}m`;
    }
  }
}

/**
 * Format foreign currency with NPR conversion
 */
export function formatForeignCurrency(amount: number, currency: 'USD' | 'EUR' | 'AUD' | 'CAD' | 'GBP' | 'JPY' | 'KRW', exchangeRate: number): { foreign: string; npr: string } {
  const symbols: { [key: string]: string } = {
    USD: '$',
    EUR: '€',
    AUD: 'A$',
    CAD: 'C$',
    GBP: '£',
    JPY: '¥',
    KRW: '₩'
  };
  
  let foreignFormatted: string;
  if (currency === 'JPY' || currency === 'KRW') {
    // No decimal places for JPY and KRW
    foreignFormatted = `${symbols[currency]}${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  } else {
    foreignFormatted = `${symbols[currency]}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  
  const nprAmount = amount * exchangeRate;
  const nprFormatted = formatNPR(nprAmount);
  
  return {
    foreign: foreignFormatted,
    npr: nprFormatted
  };
}