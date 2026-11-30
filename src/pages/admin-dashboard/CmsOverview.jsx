import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
    FileText,
    Clock,
    Layers,
    Image,
    LayoutTemplate,
    Megaphone,
    Images,
    ArrowRight,
    AlertCircle,
    Eye,
    Activity
} from "lucide-react";
import Card from "../../components/common/Card";
import adminAPI from "../../api/AdminAPI";
import RESTClient from "../../services/RESTClient";

const CmsOverview = () => {
    const navigate = useNavigate();

    const [overview, setOverview] = useState({
        livePages: 0,
        pendingDrafts: 0,
        activeSchemes: 0,
        mediaFiles: 0,
        recentActivities: [],
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const fetchOverview = useCallback(async (isMounted) => {
        try {
            setLoading(true);
            setError(null);
            const res = await RESTClient.get("/cms/admin/audits");
            if (isMounted) {
                setOverview({
                    livePages: res?.livePages ?? 0,
                    pendingDrafts: res?.pendingDrafts ?? 0,
                    activeSchemes: res?.activeSchemes ?? 0,
                    mediaFiles: res?.mediaFiles ?? 0,
                    recentActivities: res?.data ?? [],
                });
            }
        } catch (err) {
            if (isMounted) {
                setError("Failed to load overview data. Please try again later.");
            }
        } finally {
            if (isMounted) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        let isMounted = true;
        fetchOverview(isMounted);
        return () => {
            isMounted = false;
        };
    }, [fetchOverview]);

    const totalPages = Math.ceil((overview?.recentActivities?.length || 0) / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentData = (overview?.recentActivities || []).slice(indexOfFirstItem, indexOfLastItem);

    return (
        <div className="p-4 sm:p-5 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] space-y-5">
            {error && (
                <div className="flex items-center gap-3 p-4 text-sm text-red-800 border border-red-200 rounded-2xl bg-red-50">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="font-semibold">{error}</span>
                </div>
            )}

            {/* STATS CARDS */}
            {/* <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <Card
                    title="LIVE PAGES"
                    value={loading ? "..." : overview.livePages}
                    subtitle="All published pages"
                    icon={<FileText className="w-5 h-5 text-white" />}
                    gradient="bg-gradient-to-br from-blue-500 to-blue-600 shadow-md shadow-blue-500/10"
                />
                <Card
                    title="PENDING DRAFTS"
                    value={loading ? "..." : overview.pendingDrafts}
                    subtitle="Awaiting publish"
                    icon={<Clock className="w-5 h-5 text-white" />}
                    gradient="bg-gradient-to-br from-orange-500 to-orange-600 shadow-md shadow-orange-500/10"
                />
                <Card
                    title="ACTIVE SCHEMES"
                    value={loading ? "..." : overview.activeSchemes}
                    subtitle="On portal registry"
                    icon={<Layers className="w-5 h-5 text-white" />}
                    gradient="bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/10"
                />
                <Card
                    title="MEDIA FILES"
                    value={loading ? "..." : overview.mediaFiles}
                    subtitle="Images + Document PDFs"
                    icon={<Image className="w-5 h-5 text-white" />}
                    gradient="bg-gradient-to-br from-purple-500 to-purple-600 shadow-md shadow-purple-500/10"
                />
            </div> */}

            {/* QUICK ACTIONS & INTERACTIVE CARDS */}
            <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    Quick Management Console
                </h3>
                <div className="grid gap-4 md:grid-cols-3">
                    
                    {/* Hero Banner Card */}
                    <div
                        onClick={() => navigate("/admin-dashboard/herobanner")}
                        className="group relative p-4 bg-white border border-gray-100 shadow-sm cursor-pointer rounded-3xl hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-orange-500 transition-all duration-300 group-hover:w-2.5" />
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                                <LayoutTemplate className="w-5 h-5" />
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 group-hover:translate-x-1.5 transition-all duration-300" />
                        </div>
                        <h4 className="mt-4 text-lg font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
                            Hero Banner
                        </h4>
                        <p className="mt-2 text-xs text-gray-500 leading-relaxed font-normal">
                            Update visual carousel slides, dynamic titles, taglines, and external redirection actions on the landing banner.
                        </p>
                        <p className="mt-4 text-[10px] text-orange-500 font-bold bg-orange-50 px-2.5 py-1 rounded-lg w-max tracking-wide uppercase">
                            Homepage Sliders
                        </p>
                    </div>

                    {/* News & Notices Card */}
                    <div
                        onClick={() => navigate("/admin-dashboard/news")}
                        className="group relative p-4 bg-white border border-gray-100 shadow-sm cursor-pointer rounded-3xl hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500 transition-all duration-300 group-hover:w-2.5" />
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                                <Megaphone className="w-5 h-5" />
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 group-hover:translate-x-1.5 transition-all duration-300" />
                        </div>
                        <h4 className="mt-4 text-lg font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">
                            News & Notices
                        </h4>
                        <p className="mt-2 text-xs text-gray-500 leading-relaxed font-normal">
                            Publish government circulars, announcements, and policy notifications. Keep entrepreneurs up to date with core updates.
                        </p>
                        <p className="mt-4 text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg w-max tracking-wide uppercase">
                            Latest Announcements
                        </p>
                    </div>

                    {/* Gallery Card */}
                    <div
                        onClick={() => navigate("/admin-dashboard/gallery")}
                        className="group relative p-4 bg-white border border-gray-100 shadow-sm cursor-pointer rounded-3xl hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500 transition-all duration-300 group-hover:w-2.5" />
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                                <Images className="w-5 h-5" />
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1.5 transition-all duration-300" />
                        </div>
                        <h4 className="mt-4 text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                            Media Gallery
                        </h4>
                        <p className="mt-2 text-xs text-gray-500 leading-relaxed font-normal">
                            Upload high-definition photographs, promotional campaign videos, and event highlights to keep gallery media interactive.
                        </p>
                        <p className="mt-4 text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2.5 py-1 rounded-lg w-max tracking-wide uppercase">
                            Media Libraries
                        </p>
                    </div>
                </div>
            </div>

            {/* RECENT ACTIVITY TABLE CONTAINER */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-3xl overflow-hidden transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border-b border-gray-100 gap-3">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-orange-50 text-orange-500 rounded-xl">
                            <Activity size={20} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 tracking-tight">Recent Modifications</h3>
                            <p className="text-xs text-gray-400 font-medium mt-0.5">Real-time log of portal state modifications and updates</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate("/admin-dashboard/audit")}
                        className="px-4.5 py-2.5 text-xs font-bold text-orange-600 border border-orange-200 rounded-xl bg-orange-50 hover:bg-orange-100 hover:text-orange-700 active:scale-95 transition-all duration-200"
                    >
                        View System Audit Logs
                    </button>
                </div>

                {/* SCROLLABLE TABLE AREA */}
                <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
                    <table className="w-full min-w-[850px] text-sm text-left border-collapse">
                        <thead>
                            <tr className="text-xs font-bold text-gray-500 bg-gray-50 uppercase tracking-wider border-b border-gray-100">
                                <th className="p-4 pl-6">Section</th>
                                <th className="p-4">Change Description</th>
                                <th className="p-4">Executed By</th>
                                <th className="p-4">Timestamp</th>
                                <th className="p-4 text-center">Status</th>
                                <th className="p-4 text-center pr-6">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="p-12 text-center text-gray-400">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" />
                                            <span className="text-xs font-bold text-gray-500 tracking-wider">Syncing System Activity Logs...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : currentData.length > 0 ? (
                                currentData.map((row, i) => (
                                    <tr key={i} className="hover:bg-[#fcfcff] transition-colors duration-150">
                                        <td className="p-4 pl-6 font-bold text-gray-800">{row.section}</td>
                                        <td className="p-4 text-gray-600 leading-relaxed font-normal">{row.descriptions}</td>
                                        <td className="p-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-gray-700 bg-gray-100 rounded-lg border border-gray-200">
                                                {row.executedBy}
                                            </span>
                                        </td>
                                        <td className="p-4 text-gray-400 text-xs font-medium">{row.executedOn}</td>
                                        <td className="p-4 text-center">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-full border ${
                                                    row.status === "Published"
                                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                        : row.status === "Pending"
                                                            ? "bg-amber-50 text-amber-700 border-amber-200"
                                                            : "bg-gray-50 text-gray-600 border-gray-200"
                                                }`}
                                            >
                                                <span className={`w-1.5 h-1.5 rounded-full ${row.status === "SUCCESS" ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-center pr-6">
                                            <button
                                                onClick={() => navigate("/admin-dashboard/"+row.pageUrl)}
                                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border transition-all duration-200 ${
                                                    row.action === "UPDATE"
                                                        ? "text-orange-600 border-orange-200 bg-orange-50/60 hover:bg-orange-500 hover:text-white hover:border-orange-500 active:scale-95"
                                                        : "text-gray-600 border-gray-200 bg-gray-50 hover:bg-gray-100 hover:text-black active:scale-95"
                                                }`}
                                            >
                                                <Eye className="w-3.5 h-3.5" />
                                                {row.action === "UPDATE" ? "Review" : "Open"}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="p-12 text-center text-gray-400 font-medium">
                                        No recent activities logged inside target database tables.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION PANEL (Fixed Outside Scroll View) */}
                {!loading && overview?.recentActivities?.length > itemsPerPage && (
                    <div className="flex items-center justify-between p-4 border-t border-gray-100 bg-white">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage((prev) => prev - 1)}
                            className="px-4 py-2.5 text-xs font-bold text-gray-600 border border-gray-200 rounded-xl bg-gray-50 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200"
                        >
                            Previous Log Page
                        </button>

                        <span className="text-xs font-bold text-gray-500 tracking-wider">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage((prev) => prev + 1)}
                            className="px-4 py-2.5 text-xs font-bold text-gray-600 border border-gray-200 rounded-xl bg-gray-50 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200"
                        >
                            Next Log Page
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CmsOverview;