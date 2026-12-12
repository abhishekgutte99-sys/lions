import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  db,
  handleFirestoreError,
  OperationType,
  PRIMARY_ADMIN_EMAIL,
} from '../firebase';
import { useAuth } from '../context/AuthContext';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { InstituteLogo } from '../components/InstituteLogo';
import {
  addAuthorizedAdmin,
  deleteEnquiryAdmin,
  ENQUIRY_STATUS_OPTIONS,
  removeAuthorizedAdmin,
  updateEnquiryAdmin,
  type EnquiryStatus,
  type StoredAdminUser,
  type StoredEnquiry,
} from '../services/enquiries';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatIndianPhoneDisplay,
} from '../utils/contact';

type AdminTab = 'enquiries' | 'admins';

function formatTimestamp(ts: StoredEnquiry['createdAt']): string {
  if (!ts) return 'Just now';
  try {
    return ts.toDate().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

function getStatusLabel(status: EnquiryStatus): string {
  const found = ENQUIRY_STATUS_OPTIONS.find((opt) => opt.value === status);
  return found ? found.label : status;
}

function getStatusTextClass(status: EnquiryStatus): string {
  switch (status) {
    case 'new':
      return 'text-[#174A7E] font-semibold';
    case 'contacted':
      return 'text-[#9A6700] font-semibold';
    case 'counselled':
      return 'text-[#10264A] font-semibold';
    case 'enrolled':
      return 'text-emerald-800 font-semibold';
    case 'closed':
      return 'text-[#475467] font-medium';
    default:
      return 'text-[#475467]';
  }
}

export function AdminPortal() {
  useDocumentMeta({
    title: 'Administration Portal',
    description: `Restricted official administration portal for ${INSTITUTE_CONFIG.instituteName}.`,
  });

  const {
    user,
    authReady,
    isAdmin,
    isPrimaryAdmin,
    checkingAdmin,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [enquiriesError, setEnquiriesError] = useState<string | null>(null);

  const [admins, setAdmins] = useState<StoredAdminUser[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);

  // Filters & Selection
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'all'>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Detail Editor State
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Add Admin Form State
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [addingAdmin, setAddingAdmin] = useState(false);
  const [adminFormMessage, setAdminFormMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);

  // Subscribe to Enquiries ONLY when authReady && isAdmin (Zero-Trust Gate)
  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setEnquiries([]);
      setLoadingEnquiries(false);
      return;
    }

    setLoadingEnquiries(true);
    setEnquiriesError(null);
    const enquiriesQuery = query(
      collection(db, 'enquiries'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      enquiriesQuery,
      (snapshot) => {
        const list: StoredEnquiry[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            parentName: String(data.parentName ?? ''),
            studentName: String(data.studentName ?? ''),
            contactNumber: String(data.contactNumber ?? ''),
            interestedCourse: String(data.interestedCourse ?? ''),
            currentClass: String(data.currentClass ?? ''),
            message: String(data.message ?? ''),
            status: (data.status as EnquiryStatus) ?? 'new',
            adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : '',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });
        setEnquiries(list);
        setLoadingEnquiries(false);
      },
      (error) => {
        setLoadingEnquiries(false);
        setEnquiriesError('Unable to load enquiries due to permissions or connectivity.');
        try {
          handleFirestoreError(error, OperationType.LIST, 'enquiries');
        } catch {
          // Logged structurally via handleFirestoreError
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, user, isAdmin]);

  // Subscribe to Authorized Admins Registry ONLY when authReady && isAdmin
  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setAdmins([]);
      return;
    }

    setLoadingAdmins(true);
    const adminsQuery = query(
      collection(db, 'admins'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      adminsQuery,
      (snapshot) => {
        const list: StoredAdminUser[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            uid: docSnap.id,
            email: String(data.email ?? ''),
            displayName: String(data.displayName ?? ''),
            role: 'admin',
            addedBy: String(data.addedBy ?? ''),
            createdAt: data.createdAt ?? null,
          };
        });
        setAdmins(list);
        setLoadingAdmins(false);
      },
      (error) => {
        setLoadingAdmins(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'admins');
        } catch {
          // Logged structurally via handleFirestoreError
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, user, isAdmin]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (courseFilter !== 'all') {
        const c = item.interestedCourse.toLowerCase();
        if (courseFilter === 'navodaya' && !c.includes('navodaya')) return false;
        if (courseFilter === 'sainik' && !c.includes('sainik')) return false;
        if (courseFilter === 'rms' && !c.includes('rms') && !c.includes('military')) return false;
      }
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.studentName.toLowerCase().includes(q) ||
        item.parentName.toLowerCase().includes(q) ||
        item.contactNumber.includes(q) ||
        item.interestedCourse.toLowerCase().includes(q) ||
        item.currentClass.toLowerCase().includes(q)
      );
    });
  }, [enquiries, searchQuery, statusFilter, courseFilter]);

  const selectedEnquiry = useMemo(
    () => enquiries.find((e) => e.id === selectedId) ?? null,
    [enquiries, selectedId]
  );

  // Sync draft editor when selecting an enquiry
  useEffect(() => {
    if (selectedEnquiry) {
      setDraftStatus(selectedEnquiry.status);
      setDraftNotes(selectedEnquiry.adminNotes ?? '');
      setSaveSuccess(false);
      setConfirmDeleteId(null);
    }
  }, [selectedEnquiry?.id]);

  // Metrics
  const stats = useMemo(() => {
    let newCount = 0;
    let inProgressCount = 0;
    let enrolledCount = 0;
    for (const item of enquiries) {
      if (item.status === 'new') newCount += 1;
      if (item.status === 'contacted' || item.status === 'counselled') inProgressCount += 1;
      if (item.status === 'enrolled') enrolledCount += 1;
    }
    return {
      total: enquiries.length,
      newCount,
      inProgressCount,
      enrolledCount,
    };
  }, [enquiries]);

  const handleSaveEnquiryUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;
    setSavingUpdate(true);
    setSaveSuccess(false);
    try {
      await updateEnquiryAdmin(selectedEnquiry.id, draftStatus, draftNotes);
      setSaveSuccess(true);
      window.setTimeout(() => setSaveSuccess(false), 2500);
    } catch {
      setEnquiriesError('Failed to save enquiry updates. Please try again.');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleDeleteEnquiry = async (enquiryId: string) => {
    setDeleting(true);
    try {
      await deleteEnquiryAdmin(enquiryId);
      setSelectedId(null);
      setConfirmDeleteId(null);
    } catch {
      setEnquiriesError('Unable to delete enquiry. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Submitted At',
      'Status',
      'Parent Name',
      'Student Name',
      'Mobile Number',
      'Interested Course',
      'Current Class',
      'Parent Message',
      'Admin Notes',
    ];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filteredEnquiries.map((item) =>
      [
        item.id,
        formatTimestamp(item.createdAt),
        getStatusLabel(item.status),
        item.parentName,
        item.studentName,
        `+91 ${item.contactNumber}`,
        item.interestedCourse,
        item.currentClass,
        item.message,
        item.adminNotes ?? '',
      ]
        .map(escapeCell)
        .join(',')
    );

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lions-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminFormMessage(null);
    const uidTrim = newAdminUid.trim();
    const emailTrim = newAdminEmail.trim();
    const nameTrim = newAdminName.trim();

    if (!/^[a-zA-Z0-9_-]{8,128}$/.test(uidTrim)) {
      setAdminFormMessage({
        type: 'error',
        text: 'Please enter a valid Firebase User UID (alphanumeric characters, 8–128 chars).',
      });
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailTrim)) {
      setAdminFormMessage({
        type: 'error',
        text: 'Please enter a valid Google email address.',
      });
      return;
    }
    if (nameTrim.length < 2) {
      setAdminFormMessage({
        type: 'error',
        text: 'Please enter the administrator’s full name or title.',
      });
      return;
    }

    setAddingAdmin(true);
    try {
      await addAuthorizedAdmin({
        uid: uidTrim,
        email: emailTrim,
        displayName: nameTrim,
        addedByEmail: user?.email ?? PRIMARY_ADMIN_EMAIL,
      });
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
      setAdminFormMessage({
        type: 'success',
        text: `Administrator access granted to ${nameTrim} (${emailTrim}).`,
      });
    } catch {
      setAdminFormMessage({
        type: 'error',
        text: 'Could not add administrator. Verify inputs and try again.',
      });
    } finally {
      setAddingAdmin(false);
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    setAdminFormMessage(null);
    try {
      await removeAuthorizedAdmin(uid);
      setAdminFormMessage({
        type: 'success',
        text: 'Administrator access revoked immediately.',
      });
    } catch {
      setAdminFormMessage({
        type: 'error',
        text: 'Unable to revoke administrator access.',
      });
    }
  };

  const handleCopyOwnUid = async () => {
    if (!user?.uid) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      window.setTimeout(() => setCopiedUid(false), 2500);
    } catch {
      setCopiedUid(false);
    }
  };

  // ------------------------------------------------------------------
  // State 1: Initializing Auth or Verifying Admin Role
  // ------------------------------------------------------------------
  if (!authReady || checkingAdmin) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-lg p-8 max-w-sm w-full text-center">
          <Loader2
            className="w-7 h-7 text-[#10264A] animate-spin mx-auto"
            aria-hidden="true"
          />
          <p className="mt-4 text-sm font-semibold text-[#10264A]">
            Verifying Administrator Credentials...
          </p>
          <p className="mt-1 text-xs text-[#475467]">
            {INSTITUTE_CONFIG.instituteName}
          </p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // State 2: Unauthenticated — Official Admin Sign-In Gate
  // ------------------------------------------------------------------
  if (!user) {
    return (
      <div className="min-h-screen bg-[#10264A] flex flex-col justify-between p-4 sm:p-8">
        <div className="max-w-7xl w-full mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/80 hover:text-[#D6AD55] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Public Website</span>
          </Link>
        </div>

        <main className="my-10 flex items-center justify-center">
          <div className="max-w-md w-full bg-white rounded-lg border border-slate-200 shadow-2xl overflow-hidden">
            <div className="bg-[#0B1B36] px-6 py-7 text-center border-b border-[#D6AD55]/40">
              <InstituteLogo size="lg" className="mx-auto" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6AD55]">
                Official Administration Portal
              </p>
              <h1 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white">
                {INSTITUTE_CONFIG.instituteName}
              </h1>
              <p className="mt-1 text-xs text-white/70">
                {INSTITUTE_CONFIG.locationCity}, {INSTITUTE_CONFIG.locationState} · Since{' '}
                {INSTITUTE_CONFIG.establishedYear}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3 bg-[#F5F7FA] border border-slate-200 rounded-md p-4">
                <Lock className="w-5 h-5 text-[#174A7E] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs text-[#475467] leading-relaxed">
                  <p className="font-semibold text-[#10264A]">Restricted Admin-Only Access</p>
                  <p className="mt-1">
                    Admission enquiries submitted on the public website are strictly private and accessible only to verified institute administrators.
                  </p>
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full min-h-[48px] px-5 py-3 rounded-md bg-[#10264A] hover:bg-[#174A7E] text-white text-sm font-semibold flex items-center justify-center gap-3 transition-colors"
              >
                <ShieldCheck className="w-5 h-5 text-[#D6AD55] shrink-0" aria-hidden="true" />
                <span>Sign in with Official Admin Google Account</span>
              </button>

              <p className="text-[11px] text-center text-[#475467]">
                Protected by Firebase Authentication &amp; server-enforced Firestore Security Rules.
              </p>
            </div>
          </div>
        </main>

        <footer className="text-center text-xs text-white/55">
          &copy; {new Date().getFullYear()} {INSTITUTE_CONFIG.instituteName} · Private Administration System
        </footer>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // State 3: Signed In, But NOT an Authorized Admin — Strict Access Denied
  // ------------------------------------------------------------------
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-4 pb-5 border-b border-slate-200">
            <div className="w-12 h-12 rounded-full bg-red-50 border border-red-200 text-red-700 flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-700">
                Access Denied
              </p>
              <h1 className="font-display text-2xl font-bold text-[#10264A]">
                Administrator Access Required
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#475467] leading-relaxed">
            You are signed in as{' '}
            <span className="font-semibold text-[#10264A]">{user.email}</span>, which is not currently authorized to view admission enquiries for{' '}
            <span className="font-semibold text-[#10264A]">{INSTITUTE_CONFIG.instituteName}</span>.
          </p>

          <div className="bg-[#F5F7FA] border border-slate-200 rounded-md p-4 space-y-2">
            <p className="text-xs font-semibold text-[#10264A]">
              Are you an authorized institute staff member?
            </p>
            <p className="text-xs text-[#475467]">
              Share your Account UID below with the Primary Administrator so they can add you from the Authorized Admins panel.
            </p>
            <div className="pt-1 flex items-center justify-between gap-2">
              <code className="text-xs font-mono text-[#10264A] bg-white px-2.5 py-1.5 rounded border border-slate-200 truncate">
                {user.uid}
              </code>
              <button
                type="button"
                onClick={handleCopyOwnUid}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold text-[#10264A] bg-white hover:bg-slate-100 border border-slate-300 rounded-md shrink-0"
              >
                {copiedUid ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#174A7E]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy UID</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={signOutUser}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out &amp; Switch Account</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#10264A] bg-white hover:bg-[#F5F7FA] border border-slate-300 rounded-md transition-colors"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // State 4: Verified Administrator Dashboard
  // ------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 bg-[#10264A] text-white border-b border-[#D6AD55]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <InstituteLogo size="sm" />
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-bold text-white truncate">
                {INSTITUTE_CONFIG.shortName} ({INSTITUTE_CONFIG.acronym}) — Admin Portal
              </p>
              <p className="text-[11px] text-[#D6AD55] truncate">
                Signed in as {user.email}
                {isPrimaryAdmin ? ' · Primary Admin' : ' · Authorized Admin'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white/90 hover:text-[#D6AD55] border border-white/20 rounded-md transition-colors whitespace-nowrap"
            >
              <span>Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={signOutUser}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#10264A] bg-[#D6AD55] hover:bg-[#e1bc6d] rounded-md transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Workspace Navigation Tabs & Export */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div role="tablist" aria-label="Admin sections" className="flex items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'enquiries'}
              onClick={() => setActiveTab('enquiries')}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'enquiries'
                  ? 'bg-[#10264A] text-white'
                  : 'bg-white text-[#1D2939] border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Inbox className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Admission Enquiries</span>
              <span className="tabular-nums text-xs opacity-80">({enquiries.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'admins'}
              onClick={() => setActiveTab('admins')}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'admins'
                  ? 'bg-[#10264A] text-white'
                  : 'bg-white text-[#1D2939] border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Authorized Admins</span>
            </button>
          </div>

          {activeTab === 'enquiries' && filteredEnquiries.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#10264A] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Export CSV ({filteredEnquiries.length})</span>
            </button>
          )}
        </div>

        {/* ============================================================
            TAB 1: ADMISSION ENQUIRIES
           ============================================================ */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            {/* Live KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#475467]">
                  Total Enquiries
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-[#10264A] tabular-nums">
                  {stats.total}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#174A7E]">
                  New / Pending
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-[#174A7E] tabular-nums">
                  {stats.newCount}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#475467]">
                  Contacted / Counselled
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-[#10264A] tabular-nums">
                  {stats.inProgressCount}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-800">
                  Enrolled
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-emerald-800 tabular-nums">
                  {stats.enrolledCount}
                </p>
              </div>
            </div>

            {enquiriesError && (
              <div
                role="alert"
                className="p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800 flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{enquiriesError}</span>
              </div>
            )}

            {/* Search & Filter Toolbar */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col lg:flex-row lg:items-center gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#475467] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by student, parent, mobile number, or reference ID..."
                  aria-label="Search enquiries"
                  className="w-full min-h-[42px] pl-10 pr-3.5 py-2 text-sm text-[#1D2939] bg-[#F5F7FA] border border-slate-200 rounded-md focus:bg-white focus:border-[#174A7E]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as EnquiryStatus | 'all')}
                  className="min-h-[42px] px-3 py-2 text-xs sm:text-sm text-[#1D2939] bg-white border border-slate-300 rounded-md"
                >
                  <option value="all">All Statuses</option>
                  {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by course"
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  className="min-h-[42px] px-3 py-2 text-xs sm:text-sm text-[#1D2939] bg-white border border-slate-300 rounded-md"
                >
                  <option value="all">All Courses</option>
                  <option value="navodaya">Navodaya (JNVST)</option>
                  <option value="sainik">Sainik School (AISSEE)</option>
                  <option value="rms">Rashtriya Military Schools (RMS)</option>
                </select>
              </div>
            </div>

            {/* Split Master-Detail Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Enquiries List */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#10264A]">
                    Incoming Enquiries ({filteredEnquiries.length})
                  </h2>
                  <span className="text-xs text-[#475467]">Live Sync</span>
                </div>

                {loadingEnquiries ? (
                  <div className="p-12 text-center">
                    <Loader2 className="w-6 h-6 text-[#10264A] animate-spin mx-auto" />
                    <p className="mt-3 text-xs text-[#475467]">Loading admission enquiries...</p>
                  </div>
                ) : filteredEnquiries.length === 0 ? (
                  <div className="p-12 text-center">
                    <Inbox className="w-8 h-8 text-slate-300 mx-auto" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-[#10264A]">
                      No Enquiries Found
                    </p>
                    <p className="mt-1 text-xs text-[#475467] max-w-sm mx-auto">
                      {enquiries.length === 0
                        ? 'When a parent or student fills the Admission Enquiry form on the website, it will appear here immediately.'
                        : 'Try clearing your search or changing the status/course filter.'}
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200 max-h-[680px] overflow-y-auto">
                    {filteredEnquiries.map((item) => {
                      const isSelected = selectedId === item.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className={`w-full text-left px-5 py-4 transition-colors block ${
                              isSelected ? 'bg-[#EDF3F9]' : 'hover:bg-[#F5F7FA]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#10264A] truncate">
                                  {item.studentName}{' '}
                                  <span className="font-normal text-[#475467]">
                                    · {item.currentClass}
                                  </span>
                                </p>
                                <p className="mt-0.5 text-xs text-[#475467] truncate">
                                  Parent: {item.parentName} ·{' '}
                                  <span className="tabular-nums font-medium text-[#1D2939]">
                                    +91 {formatIndianPhoneDisplay(item.contactNumber)}
                                  </span>
                                </p>
                              </div>

                              <span
                                className={`text-xs whitespace-nowrap shrink-0 ${getStatusTextClass(
                                  item.status
                                )}`}
                              >
                                {getStatusLabel(item.status)}
                              </span>
                            </div>

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475467]">
                              <span className="truncate max-w-[260px]">
                                {item.interestedCourse}
                              </span>
                              <span className="tabular-nums">
                                {item.id} · {formatTimestamp(item.createdAt)}
                              </span>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Right: Enquiry Inspection & Counselling Panel */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6">
                {!selectedEnquiry ? (
                  <div className="py-16 text-center">
                    <ShieldCheck className="w-8 h-8 text-slate-300 mx-auto" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#10264A]">
                      Select an Enquiry to Inspect
                    </h3>
                    <p className="mt-1.5 text-xs text-[#475467] max-w-xs mx-auto leading-relaxed">
                      Click any enquiry on the left to view full parent contact details, dial or WhatsApp the parent directly, update follow-up status, or record counselling notes.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="pb-4 border-b border-slate-200 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#174A7E] tabular-nums">
                          {selectedEnquiry.id}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#10264A]">
                          {selectedEnquiry.studentName}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#475467]">
                          Submitted {formatTimestamp(selectedEnquiry.createdAt)}
                        </p>
                      </div>
                      <span
                        className={`text-xs uppercase tracking-wider ${getStatusTextClass(
                          selectedEnquiry.status
                        )}`}
                      >
                        {getStatusLabel(selectedEnquiry.status)}
                      </span>
                    </div>

                    {/* Quick Parent Contact Actions */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={buildTelUrl(selectedEnquiry.contactNumber)}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Call Parent</span>
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          selectedEnquiry.contactNumber,
                          `Namaste ${selectedEnquiry.parentName}, this is ${INSTITUTE_CONFIG.instituteName} (${INSTITUTE_CONFIG.locationCity}) following up on your admission enquiry (${selectedEnquiry.id}) for ${selectedEnquiry.studentName}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold text-[#10264A] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-300 rounded-md transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    {/* Immutable Submitted Fields */}
                    <dl className="bg-[#F5F7FA] border border-slate-200 rounded-md p-4 space-y-2.5 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-xs text-[#475467]">Parent / Guardian</dt>
                        <dd className="font-medium text-[#10264A] text-right">
                          {selectedEnquiry.parentName}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-xs text-[#475467]">Mobile Number</dt>
                        <dd className="font-semibold text-[#10264A] tabular-nums text-right">
                          +91 {formatIndianPhoneDisplay(selectedEnquiry.contactNumber)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-xs text-[#475467]">Current Class</dt>
                        <dd className="font-medium text-[#10264A] text-right">
                          {selectedEnquiry.currentClass}
                        </dd>
                      </div>
                      <div className="pt-2 border-t border-slate-200">
                        <dt className="text-xs text-[#475467]">Interested Course</dt>
                        <dd className="mt-0.5 font-medium text-[#10264A]">
                          {selectedEnquiry.interestedCourse}
                        </dd>
                      </div>
                      {selectedEnquiry.message && (
                        <div className="pt-2 border-t border-slate-200">
                          <dt className="text-xs text-[#475467]">Parent Message</dt>
                          <dd className="mt-0.5 text-xs text-[#1D2939] leading-relaxed whitespace-pre-wrap">
                            {selectedEnquiry.message}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {/* Admin Follow-Up Update Form */}
                    <form onSubmit={handleSaveEnquiryUpdate} className="space-y-4 pt-2">
                      <div>
                        <label
                          htmlFor="admin-enquiry-status"
                          className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#10264A]"
                        >
                          Follow-Up Status
                        </label>
                        <select
                          id="admin-enquiry-status"
                          value={draftStatus}
                          onChange={(e) => setDraftStatus(e.target.value as EnquiryStatus)}
                          className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-sm text-[#1D2939] bg-white border border-slate-300 rounded-md"
                        >
                          {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="admin-enquiry-notes"
                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#10264A]"
                          >
                            Private Counselling Notes
                          </label>
                          <span className="text-[11px] text-[#475467] tabular-nums">
                            {draftNotes.length} / 1000
                          </span>
                        </div>
                        <textarea
                          id="admin-enquiry-notes"
                          rows={3}
                          maxLength={1000}
                          value={draftNotes}
                          onChange={(e) => setDraftNotes(e.target.value)}
                          placeholder="Record call outcomes, campus visit schedule, or counselling follow-up notes (visible only to admins)."
                          className="mt-1.5 w-full px-3 py-2 text-sm text-[#1D2939] bg-white border border-slate-300 rounded-md resize-y"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="submit"
                          disabled={savingUpdate}
                          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-sm font-semibold text-white bg-[#174A7E] hover:bg-[#10264A] disabled:opacity-60 rounded-md transition-colors"
                        >
                          {savingUpdate ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                              <span>Saving...</span>
                            </>
                          ) : saveSuccess ? (
                            <>
                              <Check className="w-4 h-4" aria-hidden="true" />
                              <span>Saved</span>
                            </>
                          ) : (
                            <span>Save Follow-Up</span>
                          )}
                        </button>

                        {confirmDeleteId === selectedEnquiry.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={deleting}
                              onClick={() => handleDeleteEnquiry(selectedEnquiry.id)}
                              className="min-h-[38px] px-3 py-1.5 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-md"
                            >
                              {deleting ? 'Deleting...' : 'Confirm Delete'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#475467] hover:text-[#10264A]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(selectedEnquiry.id)}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-md transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 2: AUTHORIZED ADMINISTRATORS MANAGEMENT
           ============================================================ */}
        {activeTab === 'admins' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display text-xl font-semibold text-[#10264A]">
                  Authorized Institute Administrators
                </h2>
                <p className="mt-1 text-xs text-[#475467]">
                  Only the accounts listed below can sign in to this portal and view visitor enquiries.
                </p>
              </div>

              <ul className="divide-y divide-slate-200">
                {/* Primary Bootstrapped Admin */}
                <li className="px-6 py-4 flex items-center justify-between gap-4 bg-[#F5F7FA]/60">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#10264A]">
                      Primary Administrator
                    </p>
                    <p className="text-xs text-[#475467] truncate">{PRIMARY_ADMIN_EMAIL}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#174A7E] whitespace-nowrap">
                    System Owner
                  </span>
                </li>

                {loadingAdmins ? (
                  <li className="px-6 py-8 text-center text-xs text-[#475467]">
                    Loading additional administrators...
                  </li>
                ) : admins.length === 0 ? (
                  <li className="px-6 py-8 text-center text-xs text-[#475467]">
                    No additional staff administrators added yet.
                  </li>
                ) : (
                  admins.map((admin) => (
                    <li
                      key={admin.uid}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#10264A]">
                          {admin.displayName}
                        </p>
                        <p className="text-xs text-[#475467] truncate">{admin.email}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#475467] truncate">
                          UID: {admin.uid}
                        </p>
                      </div>

                      {admin.uid !== user.uid && (
                        <button
                          type="button"
                          onClick={() => handleRemoveAdmin(admin.uid)}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 border border-red-200 rounded-md shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Revoke</span>
                        </button>
                      )}
                    </li>
                  ))
                )}
              </ul>
            </div>

            {/* Grant Admin Access Form */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200">
                <UserPlus className="w-5 h-5 text-[#174A7E]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#10264A]">
                  Authorize Staff Administrator
                </h3>
              </div>

              <p className="mt-3 text-xs text-[#475467] leading-relaxed">
                Ask the institute staff member to visit <code className="font-mono">/admin</code>, sign in with their Google account, and share the Account UID displayed on their screen.
              </p>

              {adminFormMessage && (
                <div
                  role="status"
                  className={`mt-4 p-3 rounded-md text-xs border ${
                    adminFormMessage.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                >
                  {adminFormMessage.text}
                </div>
              )}

              <form onSubmit={handleAddAdmin} className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="new-admin-name"
                    className="block text-xs font-semibold text-[#10264A]"
                  >
                    Administrator Name / Designation
                  </label>
                  <input
                    id="new-admin-name"
                    type="text"
                    required
                    maxLength={100}
                    value={newAdminName}
                    onChange={(e) => setNewAdminName(e.target.value)}
                    placeholder="e.g. Admissions Coordinator"
                    className="mt-1 w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-admin-email"
                    className="block text-xs font-semibold text-[#10264A]"
                  >
                    Google Email Address
                  </label>
                  <input
                    id="new-admin-email"
                    type="email"
                    required
                    maxLength={150}
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="staff@gmail.com"
                    className="mt-1 w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-admin-uid"
                    className="block text-xs font-semibold text-[#10264A]"
                  >
                    Firebase Account UID
                  </label>
                  <input
                    id="new-admin-uid"
                    type="text"
                    required
                    maxLength={128}
                    value={newAdminUid}
                    onChange={(e) => setNewAdminUid(e.target.value)}
                    placeholder="Paste staff Account UID"
                    className="mt-1 w-full min-h-[42px] px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
                  />
                </div>

                <button
                  type="submit"
                  disabled={addingAdmin}
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] disabled:opacity-60 rounded-md transition-colors"
                >
                  {addingAdmin ? 'Authorizing...' : 'Grant Administrator Access'}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
