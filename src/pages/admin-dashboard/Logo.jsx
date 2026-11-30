
import { useEffect, useState } from "react";
import {
    FaEye,
    FaEdit,
    FaTrash,
    FaPlus,
} from "react-icons/fa";
import { toast } from "react-toastify";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";
import LogoForm from "./LogoForm";
import { useAuth } from "../../context/authContext";

const Logo = () => {

    const [logoData, setLogoData] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const{isContentManager, isAdmin} = useAuth();









    const [logo, setLogo] = useState({
        id: null,
        title: "",
        logoUrl: "",
        pageStatus: "DRAFT",
        logoPath: ""
    });

    useEffect(() => {
        fetchLogos();
    }, []);

    // FETCH LOGOS

    const fetchLogos = async () => {
        try {
            const response = await RESTClient.get("/cms/admin/logos");
            const data = response.data;
            setLogoData(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("ERROR fetching logos:", error);
            toast.error("Failed to load logos");
        }
    };

    // ADD NEW

    const handleAddNew = () => {
        setLogo({
            id: null,
            title: "",
            logoUrl: "",
            pageStatus: "DRAFT",
            logoPath: ""
        });
        setShowModal(true);
    };

    // EDIT

    const handleEdit = (item) => {
        setLogo(item);
        setShowModal(true);
    };

    // DELETE

    const handleDelete = async (logoId) => {
        await RESTClient.patch("cms/admin/logo/delete?logoId=" + logoId)
            .then(response => {
                toast.success(response.data);
                setShowDeleteModal(false);
                setDeleteId(null);
                fetchLogos();
            })
            .catch(error => {
                console.error("ERROR: ", error);
                toast.error("Failed to delete logo");
            });
    };

    // CLOSE MODAL

    const handleClose = () => {
        setLogo({
            id: null,
            title: "",
            logoUrl: "",
            pageStatus: "",
            logoPath: ""
        })
        setShowModal(false);
        fetchLogos();
    };


    return (
        <div className="min-h-screen bg-[#f3f6fb] p-4">

            <style>{`
                @keyframes logoModalEnter {
                    from {
                        opacity: 0;
                        transform: scale(.96) translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                .logo-modal {
                    animation: logoModalEnter .25s ease both;
                }

                .logo-card {
                    transition: all .3s ease;
                }

                .logo-card:hover {
                    transform: translateY(-4px);
                    border-color: #c4d5eb;
                    box-shadow: 0 12px 25px rgba(23, 54, 93, .09);
                }

                .logo-btn {
                    transition: all .25s ease;
                }

                .logo-btn:hover {
                    transform: translateY(-2px);
                }

                .logo-header {
                    background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
                    position: relative;
                    overflow: hidden;
                }

                .logo-header::after {
                    content: "";
                    position: absolute;
                    width: 190px;
                    height: 190px;
                    border: 1px solid rgba(255,255,255,.12);
                    border-radius: 50%;
                    right: -50px;
                    top: -105px;
                    box-shadow:
                        0 0 0 24px rgba(255,255,255,.035),
                        0 0 0 48px rgba(255,255,255,.025);
                    pointer-events: none;
                }

                .logo-input {
                    transition: all .25s ease;
                }

                .logo-input:focus {
                    border-color: #244b7b;
                    box-shadow: 0 0 0 4px rgba(36, 75, 123, .10);
                }

                .logo-upload {
                    transition: all .3s ease;
                }

                .logo-upload:hover {
                    background: #f0f6ff;
                    border-color: #315e98;
                }

                @media (prefers-reduced-motion: reduce) {
                    .logo-modal,
                    .logo-card,
                    .logo-btn,
                    .logo-upload {
                        animation: none;
                        transition: none;
                    }
                }
            `}</style>

            {/* MAIN CARD */}

            <div className="overflow-hidden bg-white border border-slate-200 shadow-sm rounded-2xl">

                {/* HEADER */}

                <div className="logo-header flex flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-6">

                    <div className="relative z-10">
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                            <FaEye />
                            <span>Homepage Content</span>
                        </div>

                        <h2 className="text-2xl font-bold text-white md:text-3xl">
                            Logo Management
                        </h2>

                        <p className="mt-1 text-sm text-blue-100/80">
                            Manage website logos and their language-wise details
                        </p>
                    </div>

                    {isContentManager && 
                    <button
                        onClick={handleAddNew}
                        className="logo-btn relative z-10 flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#17365d] transition-all bg-white shadow-lg rounded-xl hover:bg-blue-50"
                    >
                        <FaPlus />
                        Add Logo
                    </button> 
                    }

                </div>

                {/* LOGO LIST */}

                <div className="p-4 md:p-5">

                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h3 className="text-base font-bold text-slate-800">
                                All Logos
                            </h3>

                            <p className="mt-1 text-xs text-slate-400">
                                Your available website logos
                            </p>
                        </div>

                        <div className="flex items-center gap-2 px-3 py-2 border border-blue-100 rounded-xl bg-blue-50">
                            <span className="w-2 h-2 bg-blue-600 rounded-full" />

                            <span className="text-xs font-bold text-blue-800">
                                {logoData.length} Logos
                            </span>
                        </div>
                    </div>

                    {logoData.length === 0 && (
                        <div className="py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/60">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto text-3xl text-blue-300 bg-blue-50 rounded-2xl">
                                <FaEye />
                            </div>

                            <h3 className="mt-4 font-bold text-slate-700">
                                No Logos Found
                            </h3>

                            <p className="mt-1 text-sm text-slate-400">
                                Click Add Logo to create one.
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                        {logoData.map((item, index) => (

                            <div
                                key={item.id || index}
                                className="logo-card flex flex-col h-full overflow-hidden bg-white border border-slate-200 rounded-2xl"
                            >

                                {/* LOGO PREVIEW */}

                                <div className="relative flex items-center justify-center w-full h-[220px] p-6 overflow-hidden bg-slate-50">

                                    <ImageRenderer
                                        imageUrl={item.logoPath}
                                        alt={item.title}
                                    />

                                    <div className={`absolute top-3 right-3 px-3 py-1 text-[11px] font-semibold uppercase rounded-full shadow ${item.pageStatus === "LIVE" || item.pageStatus === "PUBLISH"
                                            ? "bg-emerald-600 text-white"
                                            : "bg-amber-500 text-white"
                                        }`}>
                                        {item.pageStatus || "DRAFT"}
                                    </div>

                                </div>

                                {/* CONTENT */}

                                <div className="flex flex-col flex-1 p-4">

                                    <h5 className="text-base font-bold text-slate-800 line-clamp-1">
                                        {item.title}
                                    </h5>

                                    <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
                                        <span>
                                            Language: {item.lang?.toUpperCase() || "N/A"}
                                        </span>

                                        <span>
                                            {item.fileType || "Logo"}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 pt-4 mt-auto border-t border-slate-100">

                                        {/* VIEW */}

                                        <a
                                            href={item.logoUrl || item.logoPath}
                                            target="_blank"
                                            rel="noreferrer"
                                            title="View Logo"
                                            className="flex items-center justify-center text-blue-700 transition-all bg-blue-50 w-9 h-9 rounded-xl hover:bg-blue-700 hover:text-white"
                                        >
                                            <FaEye />
                                        </a>

                                        {/* EDIT */}

                                        <button
                                            onClick={() => handleEdit(item)}
                                            title="Edit"
                                            className="flex items-center justify-center text-amber-600 transition-all bg-amber-50 w-9 h-9 rounded-xl hover:bg-amber-500 hover:text-white"
                                        >
                                            <FaEdit />
                                        </button>

                                        {/* DELETE */}

                                        <button
                                            onClick={() => {
                                                setDeleteId(item.id);
                                                setShowDeleteModal(true);
                                            }}
                                            title="Delete"
                                            className="flex items-center justify-center text-red-600 transition-all bg-red-50 w-9 h-9 rounded-xl hover:bg-red-600 hover:text-white"
                                        >
                                            <FaTrash />
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>
                </div>

            </div>

            {/* ADD / EDIT MODAL */}

            {showModal && <LogoForm logo={logo} onClose={handleClose}/>}

            {/* DELETE MODAL */}

            {showDeleteModal && (

                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm">

                    <div className="logo-modal w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl">

                        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 text-3xl text-red-500 bg-red-50 rounded-2xl">
                            <FaTrash />
                        </div>

                        <h3 className="text-xl font-bold text-center text-slate-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-center text-slate-500">
                            Are you sure you want to delete this logo?
                        </p>

                        <div className="flex gap-3 mt-6">

                            <button
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setDeleteId(null);
                                }}
                                className="logo-btn w-1/2 py-2.5 text-sm font-semibold transition border border-slate-300 rounded-xl hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(deleteId)}
                                className="logo-btn w-1/2 py-2.5 text-sm font-semibold text-white transition bg-red-500 rounded-xl hover:bg-red-600"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Logo;
