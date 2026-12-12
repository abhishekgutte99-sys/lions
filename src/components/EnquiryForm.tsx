import { useState, useEffect } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { COURSES } from '../data/courses';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatAdmissionEnquiryMessage,
  formatIndianPhoneDisplay,
  getConfirmedWhatsAppLines,
  isValidIndianMobile,
  type AdmissionEnquiryPayload,
} from '../utils/contact';
import { submitAdmissionEnquiry } from '../services/enquiries';

interface EnquiryFormProps {
  defaultCourse?: string;
}

type FieldErrors = Partial<Record<keyof AdmissionEnquiryPayload, string>>;

const CLASS_OPTIONS = [
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Other / Seeking Guidance',
];

export function EnquiryForm({ defaultCourse = '' }: EnquiryFormProps) {
  const [formData, setFormData] = useState<AdmissionEnquiryPayload>({
    parentName: '',
    studentName: '',
    contactNumber: '',
    interestedCourse: defaultCourse || COURSES[0].shortTitle,
    currentClass: '',
    message: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<AdmissionEnquiryPayload | null>(null);

  const [selectedWhatsAppLine, setSelectedWhatsAppLine] = useState<string>(() => {
    const confirmed = getConfirmedWhatsAppLines();
    return confirmed.length > 0 ? confirmed[0].number : INSTITUTE_CONFIG.phoneNumbers[0];
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultCourse) {
      setFormData((prev) => ({ ...prev, interestedCourse: defaultCourse }));
    }
  }, [defaultCourse]);

  const confirmedWhatsAppLines = getConfirmedWhatsAppLines();
  const hasConfirmedWhatsApp = confirmedWhatsAppLines.length > 0;

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    const parentTrim = formData.parentName.trim();
    if (parentTrim.length < 2 || parentTrim.length > 100) {
      nextErrors.parentName = 'Please enter the parent or guardian full name (2–100 characters).';
    }

    const studentTrim = formData.studentName.trim();
    if (studentTrim.length < 2 || studentTrim.length > 100) {
      nextErrors.studentName = 'Please enter the student full name (2–100 characters).';
    }

    if (!formData.contactNumber.trim()) {
      nextErrors.contactNumber = 'Please enter a 10-digit Indian mobile number.';
    } else if (!isValidIndianMobile(formData.contactNumber)) {
      nextErrors.contactNumber =
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }

    if (!formData.interestedCourse.trim() || formData.interestedCourse.trim().length > 120) {
      nextErrors.interestedCourse = 'Please select the course of interest.';
    }

    if (!formData.currentClass.trim() || formData.currentClass.trim().length > 60) {
      nextErrors.currentClass = 'Please select the student’s current class.';
    }

    if (formData.message.trim().length > 500) {
      nextErrors.message = 'Message must be 500 characters or fewer.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof AdmissionEnquiryPayload, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const refId = await submitAdmissionEnquiry(formData);
      setSubmittedSnapshot({ ...formData });
      setSubmittedRefId(refId);
    } catch {
      setSubmitError(
        'We could not save your enquiry right now. Please check your internet connection and try again, or call any of our official numbers directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewEnquiry = () => {
    setFormData({
      parentName: '',
      studentName: '',
      contactNumber: '',
      interestedCourse: defaultCourse || COURSES[0].shortTitle,
      currentClass: '',
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setSubmittedRefId(null);
    setSubmittedSnapshot(null);
    setCopied(false);
  };

  const formattedMessage = submittedSnapshot
    ? `${formatAdmissionEnquiryMessage(submittedSnapshot)}\nReference ID: ${submittedRefId ?? ''}`
    : '';
  const whatsAppTargetUrl = buildWhatsAppUrl(selectedWhatsAppLine, formattedMessage);

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  // Official Submitted Confirmation View
  if (submittedRefId && submittedSnapshot) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
          <div className="w-12 h-12 rounded-full bg-[#10264A] text-[#D6AD55] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
              Enquiry Submitted Officially
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#10264A]">
              Thank You, {submittedSnapshot.parentName.trim()}
            </h3>
            <p className="mt-2 text-sm text-[#475467] leading-relaxed">
              Your admission enquiry for{' '}
              <span className="font-semibold text-[#10264A]">
                {submittedSnapshot.studentName.trim()}
              </span>{' '}
              has been securely recorded and sent exclusively to the{' '}
              <span className="font-semibold text-[#10264A]">
                {INSTITUTE_CONFIG.instituteName}
              </span>{' '}
              administration desk. Our office team will review and reach out to you.
            </p>
          </div>
        </div>

        {/* Reference & Submitted Summary */}
        <div className="bg-[#F5F7FA] border border-slate-200 rounded-md p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475467]">
              Official Reference Number
            </span>
            <span className="font-mono text-sm font-bold text-[#10264A] tabular-nums">
              {submittedRefId}
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            <div>
              <dt className="text-xs text-[#475467]">Parent / Guardian</dt>
              <dd className="font-medium text-[#10264A]">{submittedSnapshot.parentName.trim()}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#475467]">Student Name</dt>
              <dd className="font-medium text-[#10264A]">{submittedSnapshot.studentName.trim()}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#475467]">Mobile Number</dt>
              <dd className="font-medium text-[#10264A] tabular-nums">
                +91 {formatIndianPhoneDisplay(submittedSnapshot.contactNumber)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#475467]">Current Class</dt>
              <dd className="font-medium text-[#10264A]">{submittedSnapshot.currentClass}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#475467]">Interested Course</dt>
              <dd className="font-medium text-[#10264A]">{submittedSnapshot.interestedCourse}</dd>
            </div>
            {submittedSnapshot.message.trim() && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#475467]">Message</dt>
                <dd className="text-[#1D2939]">{submittedSnapshot.message.trim()}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Optional Immediate Call or WhatsApp Follow-Up */}
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#174A7E]">
            Need Immediate Assistance?
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {INSTITUTE_CONFIG.contactLines.map((line) => (
              <a
                key={line.id}
                href={buildTelUrl(line.number)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {formatIndianPhoneDisplay(line.number)}</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#10264A] bg-white hover:bg-[#F5F7FA] border border-slate-300 rounded-md transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#174A7E]" aria-hidden="true" />
                  <span>Copied Summary</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Enquiry Summary</span>
                </>
              )}
            </button>

            {hasConfirmedWhatsApp && (
              <a
                href={whatsAppTargetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#10264A] bg-white hover:bg-[#F5F7FA] border border-slate-300 rounded-md transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Share Copy via WhatsApp</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleNewEnquiry}
              className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#174A7E] hover:text-[#10264A] transition-colors ml-auto"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#174A7E]">
          Official Admission Enquiry
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#10264A]">
          Request Academic Counselling
        </h3>
        <p className="mt-2 text-sm text-[#475467] leading-relaxed">
          Complete the form below to register an official admission enquiry with{' '}
          {INSTITUTE_CONFIG.instituteName}. Submitted enquiries are encrypted in transit and accessible exclusively to authorized institute administrators.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 1. Parent/Guardian Name */}
          <div>
            <label
              htmlFor="enquiry-parent-name"
              className="block text-sm font-semibold text-[#10264A]"
            >
              Parent / Guardian Name <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-parent-name"
              name="parentName"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
              value={formData.parentName}
              onChange={(e) => handleFieldChange('parentName', e.target.value)}
              aria-invalid={Boolean(errors.parentName)}
              aria-describedby={errors.parentName ? 'error-parent-name' : undefined}
              placeholder="Enter parent or guardian full name"
              className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1D2939] bg-white rounded-md border transition-colors ${
                errors.parentName
                  ? 'border-red-600 focus:border-red-600'
                  : 'border-slate-300 focus:border-[#174A7E]'
              }`}
            />
            {errors.parentName && (
              <p
                id="error-parent-name"
                role="alert"
                className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.parentName}</span>
              </p>
            )}
          </div>

          {/* 2. Student Name */}
          <div>
            <label
              htmlFor="enquiry-student-name"
              className="block text-sm font-semibold text-[#10264A]"
            >
              Student Name <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-student-name"
              name="studentName"
              type="text"
              maxLength={100}
              required
              value={formData.studentName}
              onChange={(e) => handleFieldChange('studentName', e.target.value)}
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={errors.studentName ? 'error-student-name' : undefined}
              placeholder="Enter student full name"
              className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1D2939] bg-white rounded-md border transition-colors ${
                errors.studentName
                  ? 'border-red-600 focus:border-red-600'
                  : 'border-slate-300 focus:border-[#174A7E]'
              }`}
            />
            {errors.studentName && (
              <p
                id="error-student-name"
                role="alert"
                className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.studentName}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 3. Parent Contact Number */}
          <div>
            <label
              htmlFor="enquiry-contact-number"
              className="block text-sm font-semibold text-[#10264A]"
            >
              Parent Contact Number <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <div className="mt-1.5 flex">
              <span className="inline-flex items-center px-3 text-sm font-medium text-[#475467] bg-[#F5F7FA] border border-r-0 border-slate-300 rounded-l-md tabular-nums">
                +91
              </span>
              <input
                id="enquiry-contact-number"
                name="contactNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={14}
                required
                value={formData.contactNumber}
                onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                aria-invalid={Boolean(errors.contactNumber)}
                aria-describedby={
                  errors.contactNumber ? 'error-contact-number' : 'hint-contact-number'
                }
                placeholder="10-digit mobile number"
                className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1D2939] bg-white rounded-r-md border tabular-nums transition-colors ${
                  errors.contactNumber
                    ? 'border-red-600 focus:border-red-600'
                    : 'border-slate-300 focus:border-[#174A7E]'
                }`}
              />
            </div>
            {errors.contactNumber ? (
              <p
                id="error-contact-number"
                role="alert"
                className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.contactNumber}</span>
              </p>
            ) : (
              <p id="hint-contact-number" className="mt-1.5 text-xs text-[#475467]">
                Indian 10-digit mobile number (starts with 6–9).
              </p>
            )}
          </div>

          {/* 4. Interested Course */}
          <div>
            <label
              htmlFor="enquiry-course"
              className="block text-sm font-semibold text-[#10264A]"
            >
              Interested Course <span className="text-red-700" aria-hidden="true">*</span>
            </label>
            <select
              id="enquiry-course"
              name="interestedCourse"
              required
              value={formData.interestedCourse}
              onChange={(e) => handleFieldChange('interestedCourse', e.target.value)}
              aria-invalid={Boolean(errors.interestedCourse)}
              aria-describedby={errors.interestedCourse ? 'error-course' : undefined}
              className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1D2939] bg-white rounded-md border transition-colors ${
                errors.interestedCourse
                  ? 'border-red-600 focus:border-red-600'
                  : 'border-slate-300 focus:border-[#174A7E]'
              }`}
            >
              {COURSES.map((course) => (
                <option key={course.id} value={course.shortTitle}>
                  {course.shortTitle}
                </option>
              ))}
              <option value="Navodaya (JNVST), Sainik School (AISSEE) & RMS CET — Seeking Guidance">
                All Three / Seeking Guidance (JNVST, AISSEE &amp; RMS CET)
              </option>
            </select>
            {errors.interestedCourse && (
              <p
                id="error-course"
                role="alert"
                className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.interestedCourse}</span>
              </p>
            )}
          </div>
        </div>

        {/* 5. Current Class */}
        <div>
          <label
            htmlFor="enquiry-current-class"
            className="block text-sm font-semibold text-[#10264A]"
          >
            Current Class <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-current-class"
            name="currentClass"
            required
            value={formData.currentClass}
            onChange={(e) => handleFieldChange('currentClass', e.target.value)}
            aria-invalid={Boolean(errors.currentClass)}
            aria-describedby={errors.currentClass ? 'error-current-class' : undefined}
            className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1D2939] bg-white rounded-md border transition-colors ${
              errors.currentClass
                ? 'border-red-600 focus:border-red-600'
                : 'border-slate-300 focus:border-[#174A7E]'
            }`}
          >
            <option value="">Select student’s current class</option>
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {errors.currentClass && (
            <p
              id="error-current-class"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.currentClass}</span>
            </p>
          )}
        </div>

        {/* 6. Message */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="enquiry-message"
              className="block text-sm font-semibold text-[#10264A]"
            >
              Message <span className="text-xs font-normal text-[#475467]">(Optional)</span>
            </label>
            <span className="text-xs text-[#475467] tabular-nums">
              {formData.message.length} / 500
            </span>
          </div>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            maxLength={500}
            value={formData.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Share any questions regarding admission counselling, batch timings, or entrance examination preparation."
            className={`mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#1D2939] bg-white rounded-md border transition-colors resize-y ${
              errors.message
                ? 'border-red-600 focus:border-red-600'
                : 'border-slate-300 focus:border-[#174A7E]'
            }`}
          />
          {errors.message && (
            <p
              id="error-message"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* Privacy Notice */}
        <div className="bg-[#F5F7FA] border border-slate-200 rounded-md p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#174A7E] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-[#475467] leading-relaxed">
            <span className="font-semibold text-[#10264A]">Privacy &amp; Access Guarantee:</span>{' '}
            Your enquiry details are stored securely and can be viewed{' '}
            <span className="font-semibold text-[#10264A]">only by verified administrators</span> of{' '}
            {INSTITUTE_CONFIG.instituteName}. Please do not include Aadhaar numbers, passwords, or sensitive documents.
          </p>
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors duration-150"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Submitting Official Enquiry...</span>
              </>
            ) : (
              <span>Submit Admission Enquiry</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
