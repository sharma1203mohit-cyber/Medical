import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  FlaskConical,
  Lock,
  MessageCircle,
  Search,
  Settings,
  Sheet,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { BRAND_CONTACT, MEDICAL_TOURISM_COUNTRIES } from '../data/treatments';
import {
  ADMIN_DEMO_PIN,
  buildWhatsAppInquiryUrl,
  filterInquiries,
  GOOGLE_APPS_SCRIPT_TEMPLATE,
  inquiriesToCsv,
  type AdminSettings,
  type PatientInquiryRecord,
} from '../utils/inquiry';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiries: PatientInquiryRecord[];
  onClearAll: () => void;
  onSendTestLead: () => PatientInquiryRecord;
  settings: AdminSettings;
  onSaveSettings: (next: AdminSettings) => void;
}

type AdminTab = 'leads' | 'settings';

export function AdminDashboardModal({
  isOpen,
  onClose,
  inquiries,
  onClearAll,
  onSendTestLead,
  settings,
  onSaveSettings,
}: AdminDashboardModalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('leads');
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const [draftSettings, setDraftSettings] = useState<AdminSettings>(settings);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [lastTestRecord, setLastTestRecord] = useState<PatientInquiryRecord | null>(null);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings, isOpen]);

  const availableCountries = useMemo(() => {
    const set = new Set<string>(
      MEDICAL_TOURISM_COUNTRIES.filter((c) => c !== 'Other')
    );
    inquiries.forEach((item) => {
      if (item.country?.trim()) {
        set.add(item.country.trim());
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [inquiries]);

  const availableSources = useMemo(() => {
    const set = new Set<string>(['direct', 'google_ads', 'meta_ads', 'admin_self_test']);
    inquiries.forEach((item) => {
      if (item.utmSource?.trim()) {
        set.add(item.utmSource.trim());
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [inquiries]);

  const filteredLeads = useMemo(
    () => filterInquiries(inquiries, searchQuery, countryFilter, sourceFilter),
    [inquiries, searchQuery, countryFilter, sourceFilter]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmClear(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handlePinSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pinInput.trim() === ADMIN_DEMO_PIN) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Enter demo PIN 1234 to open lead management.');
    }
  };

  const handleExportCsv = () => {
    const csvContent = inquiriesToCsv(filteredLeads);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    anchor.href = url;
    anchor.download = `medbridge-india-leads-${dateStamp}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleConfirmClear = () => {
    onClearAll();
    setConfirmClear(false);
    setSearchQuery('');
    setCountryFilter('all');
    setSourceFilter('all');
    setLastTestRecord(null);
  };

  const handleTriggerSelfTest = () => {
    const created = onSendTestLead();
    setLastTestRecord(created);
  };

  const handleSaveSettingsSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSaveSettings({
      webhookUrl: draftSettings.webhookUrl.trim(),
      gaMeasurementId: draftSettings.gaMeasurementId.trim(),
      metaPixelId: draftSettings.metaPixelId.trim(),
      autoOpenWhatsApp: Boolean(draftSettings.autoOpenWhatsApp),
    });
    setSettingsSavedMsg(true);
    setTimeout(() => setSettingsSavedMsg(false), 3000);
  };

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2500);
    } catch {
      setCopiedScript(false);
    }
  };

  const handleClose = () => {
    setConfirmClear(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <h2 id="admin-modal-title" className="text-lg font-bold text-slate-900">
              MedBridge India — Lead &amp; Ad-Tracking Dashboard
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Admin Panel"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 min-h-[40px] min-w-[40px]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!unlocked ? (
            <form onSubmit={handlePinSubmit} className="mx-auto max-w-sm space-y-4 py-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Enter Coordinator PIN</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Protected area for viewing, filtering, and exporting patient inquiries or
                  configuring Google Sheets, Gmail alerts ({BRAND_CONTACT.email}), and ad tracking.
                  Demo PIN: <span className="font-mono font-semibold text-slate-800">1234</span>
                </p>
              </div>

              <div>
                <label htmlFor="admin-pin-input" className="block text-sm font-semibold text-slate-800">
                  PIN Code
                </label>
                <input
                  id="admin-pin-input"
                  type="password"
                  inputMode="numeric"
                  autoFocus
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    if (pinError) setPinError('');
                  }}
                  placeholder="Enter 4-digit PIN"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[44px]"
                />
                {pinError && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {pinError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D645E] transition-colors min-h-[44px]"
              >
                Unlock Dashboard
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Sub-tabs + 1-Click Self-Test Button */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div role="tablist" aria-label="Admin sections" className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'leads'}
                    onClick={() => setActiveTab('leads')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
                      activeTab === 'leads'
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Users className="h-4 w-4" aria-hidden="true" />
                    <span>Patient Leads ({inquiries.length})</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'settings'}
                    onClick={() => setActiveTab('settings')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
                      activeTab === 'settings'
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Settings className="h-4 w-4" aria-hidden="true" />
                    <span>Settings &amp; Google Sheets</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleTriggerSelfTest}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0F766E] bg-white px-4 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#0F766E]/8 transition-colors min-h-[38px]"
                >
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>Send Test Lead Now</span>
                </button>
              </div>

              {/* Inline Self-Test Feedback Banner */}
              {lastTestRecord && (
                <div
                  data-testid="self-test-banner"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0F766E]/30 bg-[#0F766E]/6 px-4 py-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <p className="font-semibold text-slate-900">
                      Test Lead Logged ({lastTestRecord.id} — {lastTestRecord.status})
                    </p>
                    <p className="text-slate-600">
                      {settings.webhookUrl
                        ? `Saved to localStorage and sent via webhook to Google Sheets & ${BRAND_CONTACT.email}.`
                        : `Saved to localStorage. Paste your Google Apps Script Web App URL in Settings to also receive Gmail alerts at ${BRAND_CONTACT.email}.`}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppInquiryUrl(lastTestRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366] bg-[#25D366]/20 px-3.5 py-2 font-semibold text-slate-900 hover:bg-[#25D366]/30 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Open WhatsApp ({BRAND_CONTACT.phoneDisplay})</span>
                  </a>
                </div>
              )}

              {activeTab === 'leads' ? (
                <div className="space-y-5">
                  {/* Search + Country/Source Filters + CSV Export + Clear Data */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-1 flex-wrap items-center gap-2.5 min-w-[260px]">
                      <div className="relative flex-1 min-w-[180px]">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          aria-label="Search patient inquiries"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search name, treatment, email, status..."
                          className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
                        />
                      </div>

                      <select
                        aria-label="Filter leads by country"
                        value={countryFilter}
                        onChange={(e) => setCountryFilter(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
                      >
                        <option value="all">All Countries</option>
                        {availableCountries.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>

                      <select
                        aria-label="Filter leads by UTM source"
                        value={sourceFilter}
                        onChange={(e) => setSourceFilter(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
                      >
                        <option value="all">All Sources</option>
                        {availableSources.map((src) => (
                          <option key={src} value={src}>
                            {src}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleExportCsv}
                        disabled={filteredLeads.length === 0}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D645E] disabled:cursor-not-allowed disabled:opacity-50 transition-colors min-h-[42px]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Export to Excel (CSV)</span>
                      </button>

                      {!confirmClear ? (
                        <button
                          type="button"
                          onClick={() => setConfirmClear(true)}
                          disabled={inquiries.length === 0}
                          className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors min-h-[42px]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                          <span>Clear Data</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5">
                          <span className="text-xs font-semibold text-red-800">
                            Delete all leads?
                          </span>
                          <button
                            type="button"
                            onClick={handleConfirmClear}
                            className="rounded bg-red-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-800"
                          >
                            Confirm Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmClear(false)}
                            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Lead Count Summary */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span className="tabular-nums">
                      Showing {filteredLeads.length} of {inquiries.length} stored inquiries
                    </span>
                    <span>
                      {settings.webhookUrl
                        ? `Google Sheets + ${BRAND_CONTACT.email} webhook active`
                        : 'Saved in browser localStorage (configure Google Sheet in Settings)'}
                    </span>
                  </div>

                  {/* Inquiries Table */}
                  {filteredLeads.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
                      <p className="text-sm font-semibold text-slate-900">
                        {inquiries.length === 0
                          ? 'No patient inquiries saved yet.'
                          : 'No inquiries match your search or filters.'}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {inquiries.length === 0
                          ? 'Submitted inquiries or self-test leads will appear here.'
                          : 'Try clearing the search box or resetting Country and Source filters.'}
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                          <tr>
                            <th className="px-4 py-3">ID &amp; Status</th>
                            <th className="px-4 py-3">Patient</th>
                            <th className="px-4 py-3">Contact</th>
                            <th className="px-4 py-3">Treatment &amp; Hub</th>
                            <th className="px-4 py-3">Ad Source (UTM)</th>
                            <th className="px-4 py-3">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {filteredLeads.map((lead) => (
                            <tr key={lead.id} className="align-top hover:bg-slate-50/60">
                              <td className="px-4 py-3 whitespace-nowrap">
                                <p className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                                  {lead.id}
                                </p>
                                <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
                                  {lead.createdAt.slice(0, 10)}
                                </p>
                                <p className="mt-1 text-[11px] font-semibold text-slate-700">
                                  {lead.status || 'New'}
                                </p>
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-semibold text-slate-900">{lead.fullName}</p>
                                <p className="text-xs text-slate-600">{lead.country}</p>
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-mono text-xs text-slate-800 tabular-nums" dir="ltr">
                                  {lead.phone}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-600">{lead.email}</p>
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-slate-900">{lead.condition}</p>
                                <p className="text-xs text-slate-500">
                                  {lead.preferredCity || 'No Preference'}
                                </p>
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <p className="font-mono text-xs font-semibold text-slate-800">
                                  {lead.utmSource || 'direct'}
                                </p>
                                {lead.utmCampaign && (
                                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                                    {lead.utmCampaign}
                                  </p>
                                )}
                              </td>
                              <td className="px-4 py-3 max-w-xs text-xs leading-relaxed text-slate-600">
                                {lead.notes || '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Settings Form */}
                  <form
                    onSubmit={handleSaveSettingsSubmit}
                    className="space-y-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                  >
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Integrations, Gmail Alerting &amp; Ad-Tracking Settings
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        Every submission saves to localStorage and posts JSON to your Apps Script
                        Webhook URL—appending to Google Sheets and emailing{' '}
                        <span className="font-semibold text-slate-800">{BRAND_CONTACT.email}</span>.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="setting-webhook-url"
                        className="block text-xs font-semibold text-slate-800"
                      >
                        Google Apps Script Webhook URL
                      </label>
                      <input
                        id="setting-webhook-url"
                        type="url"
                        dir="ltr"
                        value={draftSettings.webhookUrl}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({ ...prev, webhookUrl: e.target.value }))
                        }
                        placeholder="https://script.google.com/macros/s/.../exec"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="setting-ga4-id"
                          className="block text-xs font-semibold text-slate-800"
                        >
                          Google Analytics 4 Measurement ID (Optional)
                        </label>
                        <input
                          id="setting-ga4-id"
                          type="text"
                          dir="ltr"
                          value={draftSettings.gaMeasurementId}
                          onChange={(e) =>
                            setDraftSettings((prev) => ({
                              ...prev,
                              gaMeasurementId: e.target.value,
                            }))
                          }
                          placeholder="G-XXXXXXXXXX"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="setting-meta-pixel"
                          className="block text-xs font-semibold text-slate-800"
                        >
                          Meta Pixel ID (Optional)
                        </label>
                        <input
                          id="setting-meta-pixel"
                          type="text"
                          dir="ltr"
                          value={draftSettings.metaPixelId}
                          onChange={(e) =>
                            setDraftSettings((prev) => ({ ...prev, metaPixelId: e.target.value }))
                          }
                          placeholder="123456789012345"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
                        />
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          id="setting-auto-whatsapp"
                          type="checkbox"
                          checked={draftSettings.autoOpenWhatsApp}
                          onChange={(e) =>
                            setDraftSettings((prev) => ({
                              ...prev,
                              autoOpenWhatsApp: e.target.checked,
                            }))
                          }
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0F766E] focus:ring-[#0F766E]"
                        />
                        <span className="text-xs leading-relaxed text-slate-700">
                          <strong>Auto-open WhatsApp on submit</strong> (off by default so browser
                          popup blockers do not interfere; patients always get the one-click
                          WhatsApp &amp; Copy Summary buttons)
                        </span>
                      </label>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600">
                      <p className="font-semibold text-slate-800">
                        MedBridge AI Guide (Gemini Integration)
                      </p>
                      <p className="mt-1">
                        AI responses are handled securely on the server using{' '}
                        <code className="font-mono text-[11px]">GEMINI_API_KEY</code> configured in
                        environment secrets—so no API key is ever exposed in the browser. When no
                        server key is configured, the widget automatically switches to Travel FAQ
                        Mode.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="rounded-lg bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0D645E] transition-colors min-h-[40px]"
                      >
                        Save Settings
                      </button>
                      {settingsSavedMsg && (
                        <span className="text-xs font-semibold text-[#0F766E]">
                          Settings saved cleanly.
                        </span>
                      )}
                    </div>
                  </form>

                  {/* Copyable Google Apps Script Code.gs Card */}
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <Sheet className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">
                            Google Apps Script (Code.gs) — Sheet Sync &amp; Email to{' '}
                            {BRAND_CONTACT.email}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-600">
                            Open your Google Sheet &rarr; <strong>Extensions &rarr; Apps Script</strong>,
                            paste this into <code className="font-mono">Code.gs</code>, and click{' '}
                            <strong>Deploy &rarr; New deployment &rarr; Web app</strong> (Execute as:
                            Me, Who has access: Anyone).
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleCopyScript()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 min-h-[36px]"
                      >
                        {copiedScript ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Code.gs</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-100">
                      <code>{GOOGLE_APPS_SCRIPT_TEMPLATE}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
