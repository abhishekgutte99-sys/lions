import { INSTITUTE_CONFIG, type PhoneLineConfig } from '../data/institute';

const INDIA_COUNTRY_CODE = '91';

/**
 * Formats a 10-digit Indian phone number into a readable 5-5 grouping (e.g. 99888 44844)
 * while preserving the exact supplied digits for tel: links.
 */
export function formatIndianPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phone;
}

/**
 * Builds a proper telephone URI using exact digits.
 */
export function buildTelUrl(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `tel:${digits}`;
}

/**
 * Builds an official international WhatsApp URL using India country code (+91).
 */
export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, '');
  const internationalNumber = digits.startsWith(INDIA_COUNTRY_CODE)
    ? digits
    : `${INDIA_COUNTRY_CODE}${digits}`;

  const base = `https://wa.me/${internationalNumber}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Returns only phone lines where WhatsApp has been explicitly confirmed in central config.
 */
export function getConfirmedWhatsAppLines(): PhoneLineConfig[] {
  return INSTITUTE_CONFIG.contactLines.filter((line) => line.whatsappConfirmed);
}

/**
 * Validates a standard 10-digit Indian mobile number (starting with 6, 7, 8, or 9).
 */
export function isValidIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s-]/g, '').replace(/^\+91/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

export interface AdmissionEnquiryPayload {
  parentName: string;
  studentName: string;
  contactNumber: string;
  interestedCourse: string;
  currentClass: string;
  message: string;
}

/**
 * Formats a clean, transparent admission enquiry message for WhatsApp or clipboard sharing.
 */
export function formatAdmissionEnquiryMessage(payload: AdmissionEnquiryPayload): string {
  const lines = [
    `Admission Enquiry — ${INSTITUTE_CONFIG.instituteName}`,
    '',
    `Parent/Guardian Name: ${payload.parentName.trim()}`,
    `Student Name: ${payload.studentName.trim()}`,
    `Parent Contact Number: ${payload.contactNumber.trim()}`,
    `Interested Course: ${payload.interestedCourse.trim()}`,
    `Current Class: ${payload.currentClass.trim()}`,
  ];

  if (payload.message.trim()) {
    lines.push(`Message: ${payload.message.trim()}`);
  }

  return lines.join('\n');
}
