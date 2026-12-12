import {
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { AdmissionEnquiryPayload } from '../utils/contact';

export type EnquiryStatus = 'new' | 'contacted' | 'counselled' | 'enrolled' | 'closed';

export const ENQUIRY_STATUS_OPTIONS: Array<{
  value: EnquiryStatus;
  label: string;
}> = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'counselled', label: 'Counselled' },
  { value: 'enrolled', label: 'Enrolled' },
  { value: 'closed', label: 'Closed' },
];

export interface StoredEnquiry {
  id: string;
  parentName: string;
  studentName: string;
  contactNumber: string;
  interestedCourse: string;
  currentClass: string;
  message: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface StoredAdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin';
  addedBy: string;
  createdAt: Timestamp | null;
}

/**
 * Generates a clean alphanumeric Firestore document ID matching `^[a-zA-Z0-9_-]+$` (<= 128 chars).
 */
function generateEnquiryId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `LIONS-${y}${m}${d}-${randomPart}`;
}

/**
 * Normalizes a 10-digit Indian mobile number to match `^[6-9][0-9]{9}$`.
 */
export function normalizeIndianMobile(raw: string): string {
  return raw.replace(/[\s-]/g, '').replace(/^\+91/, '').slice(0, 10);
}

/**
 * Public write-only submission of an admission enquiry into `/enquiries/{enquiryId}`.
 * Enforces identical bounds to firebase-blueprint.json & firestore.rules.
 */
export async function submitAdmissionEnquiry(
  payload: AdmissionEnquiryPayload
): Promise<string> {
  const enquiryId = generateEnquiryId();
  const cleanPhone = normalizeIndianMobile(payload.contactNumber);

  const sanitizedData = {
    parentName: payload.parentName.trim().slice(0, 100),
    studentName: payload.studentName.trim().slice(0, 100),
    contactNumber: cleanPhone,
    interestedCourse: payload.interestedCourse.trim().slice(0, 120),
    currentClass: payload.currentClass.trim().slice(0, 60),
    message: payload.message.trim().slice(0, 500),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docPath = `enquiries/${enquiryId}`;
  try {
    await setDoc(doc(db, 'enquiries', enquiryId), sanitizedData);
    return enquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

/**
 * Admin-only update of enquiry workflow status and private counselling notes.
 */
export async function updateEnquiryAdmin(
  enquiryId: string,
  status: EnquiryStatus,
  adminNotes: string
): Promise<void> {
  const docPath = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), {
      status,
      adminNotes: adminNotes.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

/**
 * Admin-only deletion of an enquiry record (e.g., duplicate or spam).
 */
export async function deleteEnquiryAdmin(enquiryId: string): Promise<void> {
  const docPath = `enquiries/${enquiryId}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

/**
 * Admin-only authorization of an additional institute administrator by Firebase Auth UID.
 */
export async function addAuthorizedAdmin(params: {
  uid: string;
  email: string;
  displayName: string;
  addedByEmail: string;
}): Promise<void> {
  const cleanUid = params.uid.trim();
  const docPath = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      email: params.email.trim().toLowerCase().slice(0, 150),
      displayName: params.displayName.trim().slice(0, 100),
      role: 'admin' as const,
      addedBy: params.addedByEmail.trim().slice(0, 150),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

/**
 * Admin-only revocation of an authorized administrator account.
 */
export async function removeAuthorizedAdmin(uid: string): Promise<void> {
  const docPath = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
