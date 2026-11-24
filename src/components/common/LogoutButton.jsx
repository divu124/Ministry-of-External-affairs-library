import { LogOut } from "lucide-react";
import { toast } from "react-toastify";

// Static build: there is no session to end.
const LogoutButton = () => (
  <button
    type="button"
    onClick={() => toast.info("Logout is disabled in the static demo")}
    className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 transition bg-white border rounded-lg border-slate-300 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-700"
  >
    <LogOut className="w-4 h-4" />
    <span className="hidden sm:inline">Logout</span>
  </button>
);

export default LogoutButton;
