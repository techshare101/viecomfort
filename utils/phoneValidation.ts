const COUNTRY_CODES = {
  US: '+1',
  CA: '+1',
  UK: '+44',
  // Add more as needed
};

export function formatPhoneNumber(input: string): string {
  // Remove all non-numeric characters
  const numbers = input.replace(/\D/g, '');
  
  // Check if it starts with a country code
  const hasCountryCode = Object.values(COUNTRY_CODES).some(code => 
    input.startsWith(code)
  );

  // Default to US format if no country code
  if (!hasCountryCode) {
    // Add US country code
    return formatUSNumber('+1' + numbers);
  }

  // Format based on country code
  if (input.startsWith('+1')) {
    return formatUSNumber(input);
  } else if (input.startsWith('+44')) {
    return formatUKNumber(input);
  }

  // Return cleaned number if no specific formatting
  return '+' + numbers;
}

function formatUSNumber(input: string): string {
  const numbers = input.replace(/\D/g, '');
  
  if (numbers.length <= 1) {
    return '+';
  }
  if (numbers.length <= 2) {
    return '+' + numbers;
  }
  if (numbers.length <= 5) {
    return `+${numbers.slice(0, 1)} (${numbers.slice(1)}`;
  }
  if (numbers.length <= 8) {
    return `+${numbers.slice(0, 1)} (${numbers.slice(1, 4)}) ${numbers.slice(4)}`;
  }
  return `+${numbers.slice(0, 1)} (${numbers.slice(1, 4)}) ${numbers.slice(4, 7)}-${numbers.slice(7, 11)}`;
}

function formatUKNumber(input: string): string {
  const numbers = input.replace(/\D/g, '');
  
  if (numbers.length <= 2) {
    return '+';
  }
  if (numbers.length <= 3) {
    return '+' + numbers;
  }
  if (numbers.length <= 7) {
    return `+${numbers.slice(0, 2)} ${numbers.slice(2)}`;
  }
  return `+${numbers.slice(0, 2)} ${numbers.slice(2, 6)} ${numbers.slice(6)}`;
}

export function validatePhoneNumber(phone: string): boolean {
  // Basic validation - must have country code and minimum length
  if (!phone.startsWith('+')) return false;
  
  const numbers = phone.replace(/\D/g, '');
  if (numbers.length < 10) return false;
  
  // Validate US/Canada numbers
  if (phone.startsWith('+1')) {
    return /^\+1 \(\d{3}\) \d{3}-\d{4}$/.test(phone);
  }
  
  // Validate UK numbers
  if (phone.startsWith('+44')) {
    return /^\+44 \d{4} \d{6}$/.test(phone);
  }
  
  // For other countries, just ensure minimum length
  return numbers.length >= 10;
}