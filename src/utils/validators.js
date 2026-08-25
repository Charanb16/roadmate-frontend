export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
}

export function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(String(phone).replace(/[^0-9]/g, ''));
}

export function isValidRegNumber(reg) {
  // Indian Vehicle Reg format: AP31AB1234 or DL01A1234 etc.
  const clean = String(reg).replace(/\s+/g, '').toUpperCase();
  return clean.length >= 6 && clean.length <= 12;
}

export function parseApiErrors(error) {
  if (!error) return { general: 'An unexpected error occurred.' };
  if (error.response?.data) {
    const data = error.response.data;
    if (typeof data === 'string') return { general: data };
    if (data.detail) return { general: data.detail };
    if (data.error) return { general: data.error };
    // DRF field errors dictionary { email: ['Invalid'], password: [...] }
    const fieldErrors = {};
    for (const [key, val] of Object.entries(data)) {
      fieldErrors[key] = Array.isArray(val) ? val.join(' ') : String(val);
    }
    return fieldErrors;
  }
  if (error.message) {
    if (error.message.includes('Network Error')) {
      return { general: 'Unable to connect to Roadmate API. Check your network or verify the backend server is running.' };
    }
    return { general: error.message };
  }
  return { general: 'Request failed. Please try again.' };
}
