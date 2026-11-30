export const pageStatusList = [
    { key: "", value: "--select--" },
    { key: "DRAFT", value: "Draft" },
    { key: "APPROVAL", value: "Approval" }
]

export const statusClass = (status) => {
    switch (status) {
        case "PUBLISH":
            return "bg-emerald-100 text-emerald-700";

        case "APPROVAL":
            return "bg-amber-100 text-amber-700";

        case "DRAFT":
            return "bg-slate-100 text-slate-700";

        default:
            return "bg-gray-100 text-gray-700";
    }
};

export const pageStatusOptions = [
    { value: "", label: "--select--" },
    { value: "DRAFT", label: "Return to Draft" },
    { value: "PUBLISH", label: "Published" },
];