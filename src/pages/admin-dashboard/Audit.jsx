import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Search,
  FileText,
  RefreshCw,
  Download,
  Clock,
  User,
  Activity,
  Server,
} from "lucide-react";
import adminAPI from "../../api/AdminAPI";
import * as XLSX from "xlsx";

const getActionMeta = (action) => {
  const act = (action || "").toUpperCase();

  if (act.includes("APPROVE") || act.includes("SUCCESS")) {
    return {
      type: "success",
      icon: "✓",
      label: "Approved",
    };
  }
  if (act.includes("REJECT") || act.includes("FAIL")) {
    return {
      type: "error",
      icon: "✕",
      label: "Rejected",
    };
  }
  if (act.includes("RETURN")) {
    return {
      type: "warning",
      icon: "⟲",
      label: act.replace(/_/g, " "),
    };
  }
  if (act.includes("FORWARD")) {
    return {
      type: "info",
      icon: "➜",
      label: act.replace(/_/g, " "),
    };
  }
  if (act.includes("SUBMITTED") || act.includes("SUBMIT")) {
    return {
      type: "primary",
      icon: "↑",
      label: "Submitted",
    };
  }
  return {
    type: "gray",
    icon: "•",
    label: act.replace(/_/g, " ") || "N/A",
  };
};

// Read a display name from fields that may be present in the API response.
// No applicant/unit name is hardcoded in the UI.
const getApplicantLabel = (app) => {
  const directFields = [
    app?.unitName,
    app?.applicantName,
    app?.enterpriseName,
    app?.businessName,
    app?.firmName,
    app?.companyName,
    app?.unit?.unitName,
    app?.unit?.name,
    app?.applicant?.name,
    app?.applicant?.fullName,
    app?.entrepreneur?.name,
    app?.user?.name,
    app?.user?.fullName,
  ];

  const value = directFields.find(
    (item) => typeof item === "string" && item.trim() && item !== "N/A"
  );

  return value || "N/A";
};

const getEventColors = (type) => {
  const styles = {
    error: {
      icon: "bg-red-500",
      dot: "bg-red-500",
      badge: "border-red-200 bg-red-50 text-red-700",
      stage: "border-red-200 bg-red-50 text-red-700",
    },
    success: {
      icon: "bg-green-500",
      dot: "bg-green-500",
      badge: "border-green-200 bg-green-50 text-green-700",
      stage: "border-green-200 bg-green-50 text-green-700",
    },
    info: {
      icon: "bg-[#2563eb]",
      dot: "bg-orange-400",
      badge: "border-orange-200 bg-orange-50 text-orange-700",
      stage: "border-orange-200 bg-orange-50 text-orange-700",
    },
    warning: {
      icon: "bg-amber-500",
      dot: "bg-amber-500",
      badge: "border-amber-200 bg-amber-50 text-amber-700",
      stage: "border-amber-200 bg-amber-50 text-amber-700",
    },
    primary: {
      icon: "bg-blue-500",
      dot: "bg-blue-500",
      badge: "border-blue-200 bg-blue-50 text-blue-700",
      stage: "border-blue-200 bg-blue-50 text-blue-700",
    },
    gray: {
      icon: "bg-[#667085]",
      dot: "bg-[#98a2b3]",
      badge: "border-[#e4e7ec] bg-[#f9fafb] text-[#475467]",
      stage: "border-[#e4e7ec] bg-[#f9fafb] text-[#475467]",
    },
  };

  return styles[type] || styles.gray;
};

const Audit = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchAuditLogs("");
    // Initial fetch only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAuditLogs = async (searchId = applicationId) => {
    try {
      setLoading(true);
      const res = await adminAPI.getApplicationLogs(searchId);
      const payload = res?.data ?? res;

      let rawData = [];
      if (Array.isArray(payload)) {
        rawData = payload;
      } else if (payload && typeof payload === "object") {
        if (Array.isArray(payload.data)) {
          rawData = payload.data;
        } else if (Array.isArray(payload.content)) {
          rawData = payload.content;
        } else {
          rawData = [payload];
        }
      }

      // Some APIs return a single application with its logs; others may return
      // an array of applications. Preserve all API fields for the summary UI.
      const mappedApps = rawData
        .map((app, appIndex) => {
          const logsList = Array.isArray(app?.logs) ? app.logs : [];
          const formattedLogs = logsList
            .map((log, logIndex) => ({
              ...log,
              id: log.id ?? `${appIndex}-${logIndex}`,
              meta: getActionMeta(log.action),
              formattedTime: log.time
                ? new Date(log.time).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })
                : "N/A",
            }))
            // Keep latest activity first, matching the summary's latest stage.
            .sort((a, b) => {
              const timeA = a.time ? new Date(a.time).getTime() : 0;
              const timeB = b.time ? new Date(b.time).getTime() : 0;
              return timeB - timeA;
            });

          return {
            ...app,
            applicationId: app?.applicationId || app?.applicationID || app?.id || "N/A",
            applicantLabel: getApplicantLabel(app),
            logs: formattedLogs,
          };
        })
        .filter((app) => app.applicationId !== "N/A");

      setApplications(mappedApps);

      if (mappedApps.length) {
        // Preserve the selected application on refresh; otherwise select the first one.
        const currentSelectedId = selectedApp?.applicationId;
        const previouslySelected = currentSelectedId
          ? mappedApps.find((app) => app.applicationId === currentSelectedId)
          : null;
        setSelectedApp(previouslySelected || mappedApps[0]);
      } else {
        setSelectedApp(null);
        toast.info("No applications with audit logs were returned by the API");
      }
    } catch (error) {
      console.error("AUDIT LOG ERROR", error);
      toast.error("Failed to fetch audit logs");
      setSelectedApp(null);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!selectedApp || !selectedApp.logs?.length) {
      toast.warning("No logs to export");
      return;
    }

    const exportData = selectedApp.logs.map((log) => ({
      "Application ID": selectedApp.applicationId,
      "Applicant / Unit": selectedApp.applicantLabel,
      Action: log.action || "N/A",
      Remarks: log.remarks || "N/A",
      "Performed By": log.performedBy || "N/A",
      Role: log.role || "N/A",
      Status: log.meta?.label || "N/A",
      "Date Time": log.formattedTime || "N/A",
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Audit Logs");
    XLSX.writeFile(workbook, `audit-log-${selectedApp.applicationId}.xlsx`);
    toast.success("Excel exported successfully");
  };

  const latestLog = selectedApp?.logs?.[0];
  const latestColors = getEventColors(latestLog?.meta?.type);

  return (
    <div className="bg-[#f5f7fb] p-3 sm:p-4 lg:p-4">
      <div className="mx-auto max-w-[1600px] space-y-4">
        {/* Navigation */}
        <div className="flex gap-3 border-b border-[#e4e7ec] text-sm">
          <Link
            to="/admin-dashboard/alluser"
            className="border-b-2 border-transparent px-2 pb-2 font-medium text-[#667085] transition hover:text-[#2563eb]"
          >
            All Users
          </Link>
          <Link
            to="/admin-dashboard/audit"
            className="border-b-2 border-[#2563eb] px-2 pb-2 font-semibold text-[#2563eb]"
          >
            Audit Log
          </Link>
        </div>

        {/* Page header and search */}
        <section className="flex flex-col gap-3 rounded-2xl border border-[#eaecf0] bg-white p-4 shadow-sm sm:p-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f0fe]">
              <Activity size={24} className="text-[#2563eb]" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight text-[#101828] sm:text-2xl">
                System Audit Log
              </h1>
              <p className="mt-1 text-sm leading-6 text-[#667085]">
                Monitor application activities, status changes and workflow history.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row xl:w-auto">
            <div className="relative min-w-0 flex-1 xl:w-[330px]">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#98a2b3]"
              />
              <input
                type="text"
                aria-label="Search by Application ID"
                placeholder="Filter applications by ID..."
                value={applicationId}
                onChange={(event) => setApplicationId(event.target.value)}
                className="h-11 w-full rounded-xl border border-[#d0d5dd] bg-white pl-10 pr-3 text-sm text-[#101828] outline-none transition placeholder:text-[#98a2b3] focus:border-[#2563eb] focus:ring-4 focus:ring-orange-100"
              />
            </div>
            <button
              type="button"
              onClick={() => fetchAuditLogs("")}
              disabled={loading}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              {loading ? "Loading..." : "Get Logs"}
            </button>

          </div>
        </section>

        {!showDetails ? (
          <>
            {/* All applications: select one to view its audit history */}
            <section className="overflow-hidden rounded-2xl border border-[#eaecf0] bg-white shadow-sm">
              <div className="flex flex-col gap-2 border-b border-[#eaecf0] px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
                <div>
                  <h2 className="text-base font-bold text-[#101828]">All Applications</h2>
                  <p className="mt-1 text-xs text-[#667085]">Select an application to view its audit trail.</p>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-[#fed7aa] bg-[#eff6ff] px-3 py-1.5 text-xs font-semibold text-[#c65d12]">
                  {applications.length} {applications.length === 1 ? "Application" : "Applications"}
                </span>
              </div>

              {(() => {
                const filteredApplications = applications.filter((app) =>
                  String(app.applicationId).toLowerCase().includes(applicationId.trim().toLowerCase())
                );

                return filteredApplications.length ? (
                  <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:p-4">
                    {filteredApplications.map((app) => {
                      const isSelected = selectedApp?.applicationId === app.applicationId;
                      const appLatestLog = app.logs?.[0];
                      const appStageColors = getEventColors(appLatestLog?.meta?.type);

                      return (
                        <button
                          key={app.applicationId}
                          type="button"
                          onClick={() => { setSelectedApp(app); setShowDetails(true); }}
                          aria-pressed={isSelected}
                          className={`min-w-0 rounded-xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-orange-200 ${isSelected
                              ? "border-[#2563eb] bg-[#eff6ff] shadow-sm ring-1 ring-[#2563eb]/20"
                              : "border-[#eaecf0] bg-white hover:border-[#fdba74] hover:bg-[#f5f9ff]"
                            }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${isSelected ? "bg-[#2563eb] text-white" : "bg-[#e8f0fe] text-[#2563eb]"}`}>
                              <FileText size={19} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="break-words text-xs font-bold leading-5 text-[#101828]">
                                {app.applicationId}
                              </p>
                              <p className="mt-1 text-xs text-[#667085]">
                                {app.logs?.length || 0} {(app.logs?.length || 0) === 1 ? "event" : "events"}
                              </p>
                            </div>
                            {isSelected && <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#2563eb]" />}
                          </div>
                          <div className="mt-3 border-t border-[#eaecf0] pt-3">
                            <span className={`inline-flex max-w-full rounded-lg border px-2.5 py-1 text-[10px] font-semibold leading-4 whitespace-normal break-words ${appStageColors.stage}`}>
                              {appLatestLog?.action?.replaceAll("_", " ") || "No status"}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center">
                    <Search size={24} className="mx-auto text-[#98a2b3]" />
                    <p className="mt-2 text-sm font-semibold text-[#344054]">No matching applications</p>
                    <p className="mt-1 text-xs text-[#667085]">Try a different Application ID or clear the filter.</p>
                    {applicationId && (
                      <button type="button" onClick={() => setApplicationId("")} className="mt-3 text-sm font-semibold text-[#1d4ed8] hover:underline">
                        Clear filter
                      </button>
                    )}
                  </div>
                );
              })()}
            </section>

          </>
        ) : (
          <div className="space-y-3 ">

            {/* Main audit panel */}
            <section className="overflow-hidden rounded-2xl border border-[#eaecf0] bg-white shadow-sm">
              {selectedApp ? (
                <>
                  {/* Application overview */}
                  <div className="border-b border-[#eaecf0] bg-gradient-to-br from-white to-[#f5f9ff] p-4 sm:p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setShowDetails(false)}
                            title="Back to All Applications"
                            aria-label="Back to All Applications"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#fed7aa] bg-white text-[#c65d12] transition hover:bg-[#e8f0fe] hover:border-[#2563eb]"
                          >
                            <span className="text-xl leading-none">←</span>
                          </button>

                          <div>
                            <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                              Application Overview
                            </h2>
                            <p className="mt-1 text-sm text-[#667085]">
                              Application details and latest workflow status
                            </p>
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#fed7aa] bg-[#eff6ff] px-3 py-1.5 text-xs font-semibold text-[#c65d12]">
                        <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                        {selectedApp.logs.length} Events
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      <div className="min-w-0 rounded-xl border border-[#eaecf0] bg-white p-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#667085]">
                          <FileText size={16} className="text-[#2563eb]" /> Application ID
                        </div>
                        <p className="break-words text-sm font-bold leading-6 text-[#101828]">
                          {selectedApp.applicationId}
                        </p>
                      </div>

                      <div className="min-w-0 rounded-xl border border-[#eaecf0] bg-white p-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#667085]">
                          <User size={16} className="text-[#2563eb]" /> Applicant / Unit
                        </div>
                        <p className="break-words text-sm font-semibold leading-6 text-[#101828]">
                          {selectedApp.applicantLabel || "N/A"}
                        </p>
                      </div>

                      <div className="min-w-0 rounded-xl border border-[#eaecf0] bg-white p-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#667085]">
                          <Activity size={16} className="text-[#2563eb]" /> Current Stage
                        </div>
                        <span className={`inline-flex max-w-full items-center rounded-lg border px-3 py-1.5 text-xs font-bold leading-5 whitespace-normal break-words ${latestColors.stage}`}>
                          {latestLog?.action?.replaceAll("_", " ") || "N/A"}
                        </span>
                      </div>

                      <div className="min-w-0 rounded-xl border border-[#eaecf0] bg-white p-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#667085]">
                          <Clock size={16} className="text-[#2563eb]" /> Last Updated
                        </div>
                        <p className="break-words text-sm font-semibold leading-6 text-[#101828]">
                          {latestLog?.formattedTime || "N/A"}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#667085]">
                      <Server size={14} className="shrink-0 text-[#98a2b3]" />
                      Audit trail contains <strong className="text-[#344054]">{selectedApp.logs.length} state transitions</strong>.
                    </p>
                  </div>

                  {/* Event stream heading */}
                  <div className="flex flex-col gap-2 border-b border-[#eaecf0] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f0fe]">
                        <Activity size={21} className="text-[#2563eb]" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-[#101828] sm:text-lg">Event Stream</h2>
                        <p className="mt-0.5 text-xs text-[#667085]">Complete workflow history</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleExport}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#fed7aa] bg-white px-4 text-sm font-semibold text-[#c65d12] transition hover:bg-[#eff6ff]"
                    >
                      <Download size={17} />
                      Export Excel
                    </button>
                  </div>

                  {/* Responsive event table */}
                  {selectedApp.logs.length ? (
                    <div className="overflow-x-auto">
                      <div className="min-w-[1080px]">
                        <div className="grid grid-cols-[175px_205px_minmax(220px,1fr)_150px_130px_150px] border-b border-[#eaecf0] bg-[#f9fafb] px-2">
                          {["DATE & TIME", "EVENT", "REMARKS", "PERFORMED BY", "ROLE", "STATUS"].map((heading) => (
                            <div key={heading} className="px-3 py-3.5 text-[10px] font-bold tracking-wider text-[#667085]">
                              {heading}
                            </div>
                          ))}
                        </div>

                        <div className="divide-y divide-[#eaecf0]">
                          {selectedApp.logs.map((log, index) => {
                            const colors = getEventColors(log.meta?.type);
                            return (
                              <div key={log.id} className="grid grid-cols-[175px_205px_minmax(220px,1fr)_150px_130px_150px] px-2 transition-colors hover:bg-[#f5f9ff]">
                                <div className="relative flex items-start gap-3 px-3 py-3">
                                  <div className="relative flex shrink-0 flex-col items-center self-stretch">
                                    <span className={`relative z-10 mt-1 h-3.5 w-3.5 rounded-full border-[3px] border-white ring-1 ring-[#eaecf0] ${colors.dot}`} />
                                    {index !== selectedApp.logs.length - 1 && (
                                      <span className="absolute bottom-[-20px] top-4 w-px bg-[#d0d5dd]" />
                                    )}
                                  </div>
                                  <p className="min-w-0 break-words text-xs font-semibold leading-5 text-[#344054]">
                                    {log.formattedTime || "N/A"}
                                  </p>
                                </div>

                                <div className="flex min-w-0 items-start gap-3 px-3 py-3">
                                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white shadow-sm ${colors.icon}`}>
                                    {log.meta?.icon || "•"}
                                  </div>
                                  <p className="min-w-0 break-words pt-1 text-xs font-bold leading-5 text-[#101828]">
                                    {log.action?.replaceAll("_", " ") || "N/A"}
                                  </p>
                                </div>

                                <div className="flex min-w-0 items-start px-3 py-3">
                                  <p className="w-full whitespace-pre-wrap break-words text-xs leading-6 text-[#475467]">
                                    {log.remarks || "Application workflow updated."}
                                  </p>
                                </div>

                                <div className="flex min-w-0 items-start px-3 py-3">
                                  <p className="break-words text-xs font-medium leading-6 text-[#344054]">
                                    {log.performedBy || "N/A"}
                                  </p>
                                </div>

                                <div className="flex min-w-0 items-start px-3 py-3">
                                  <span className="inline-flex max-w-full items-center rounded-lg border border-[#fed7d7] bg-[#fff5f5] px-2.5 py-1.5 text-[10px] font-bold leading-4 text-[#c84b4b] whitespace-normal break-words">
                                    {log.role || "N/A"}
                                  </span>
                                </div>

                                <div className="flex min-w-0 items-start px-3 py-3">
                                  <span className={`inline-flex max-w-full items-center rounded-lg border px-2.5 py-1.5 text-[10px] font-bold leading-4 whitespace-normal break-words ${colors.badge}`}>
                                    {log.meta?.label || "N/A"}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 py-14 text-center">
                      <FileText size={28} className="mx-auto text-[#98a2b3]" />
                      <p className="mt-3 text-sm font-semibold text-[#344054]">No events available</p>
                      <p className="mt-1 text-xs text-[#667085]">No audit entries were returned for this application.</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eaecf0] bg-[#f9fafb] px-4 py-2.5 sm:px-4">
                    <p className="flex items-center gap-2 text-xs text-[#667085]"><Server size={15} /> Audit history</p>
                    <p className="text-xs font-semibold text-[#475467]">{selectedApp.logs.length} total events recorded</p>
                  </div>
                </>
              ) : (
                <div className="flex min-h-[360px] flex-col items-center justify-center px-4 py-8 text-center">
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f0fe]">
                    <FileText size={30} className="text-[#2563eb]" />
                  </div>
                  <h2 className="text-lg font-bold text-[#101828]">
                    {loading ? "Loading Audit Logs..." : "No Application Found"}
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-[#667085]">
                    {loading
                      ? "Please wait while the application workflow history is loaded."
                      : "No application audit data is available. Use Refresh Logs to load the application list again."}
                  </p>
                  {!loading && (
                    <button
                      type="button"
                      onClick={() => fetchAuditLogs()}
                      className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
                    >
                      <RefreshCw size={16} /> Get Logs
                    </button>
                  )}
                </div>
              )}
            </section>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#98a2b3]">
          <span>CMS Portal · System Audit Log</span>
          <span>Application workflow history</span>
        </div>
      </div>
    </div>
  );
};

export default Audit;
