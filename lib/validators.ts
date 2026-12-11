export function validateIndianMobile(rawPhone: string): {
  isValid: boolean;
  cleaned: string;
  error?: string;
} {
  const cleaned = rawPhone.replace(/\s+/g, "").replace(/^(\+91|91|0)/, "");

  if (!/^[6-9]\d{9}$/.test(cleaned)) {
    return {
      isValid: false,
      cleaned,
      error: "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
    };
  }

  if (/^(\d)\1{9}$/.test(cleaned)) {
    return {
      isValid: false,
      cleaned,
      error: "Repeated dummy numbers like 9999999999 are not allowed.",
    };
  }

  const blockedSequences = [
    "9876543210",
    "6789012345",
    "7890123456",
    "8901234567",
    "9012345678",
  ];
  if (blockedSequences.includes(cleaned)) {
    return {
      isValid: false,
      cleaned,
      error: "Please enter your real WhatsApp/Mobile number.",
    };
  }

  return { isValid: true, cleaned };
}