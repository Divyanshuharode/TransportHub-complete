import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Swal from "sweetalert2";
import moment from "moment";

import { CiEdit } from "react-icons/ci";
import { Shield, Plus, Search } from "lucide-react";

import RoleUpdateModal from "./UpdateModal";
import RoleAddModal from "./AddModal";
import {
    getRoles,
    addRole as addRoleApi,
    updateRole as updateRoleApi,
    // deleteRole as deleteRoleApi
} from "../../services/role.service";

// 🔥 Dark Theme Table Styles for react-data-table-component
const tableStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    headRow: {
        style: {
            backgroundColor: "#050810",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            minHeight: "48px",
        },
    },
    headCells: {
        style: {
            color: "#94a3b8",
            fontSize: "11px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
        },
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            color: "#cbd5e1",
            fontSize: "13px",
            minHeight: "56px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        },
        highlightOnHoverStyle: {
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            transition: "background-color 0.2s",
        },
    },
    pagination: {
        style: {
            backgroundColor: "transparent",
            color: "#94a3b8",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            minHeight: "56px",
        },
        pageButtonsStyle: {
            color: "#94a3b8",
            fill: "#94a3b8",
            "&:hover:not(:disabled)": {
                backgroundColor: "rgba(20, 184, 166, 0.1)",
                color: "#14b8a6",
            },
            "&:focus": {
                outline: "none",
                backgroundColor: "transparent",
            },
        },
    },
    noData: {
        style: {
            backgroundColor: "transparent",
        },
    },
};

export default function Roles() {
    const [roles, setRoles] = useState([]);
    const [rname, setrname] = useState("");
    const [Rid, setRid] = useState("");
    const [Rname, setRname] = useState("");
    const [open, setOpen] = useState(false);
    const [openUpdate, setOpenUpdate] = useState(false);

    const fetchRoles = async () => {
        try {
            const res = await getRoles();
            setRoles(res.data.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchRoles();
    }, []);

    const addRole = async () => {
        try {
            await addRoleApi({ role_name: rname });
            await Swal.fire({
                icon: "success",
                title: "Role added successfully",
                text: "View role list",
                confirmButtonText: "Ok",
                background: "#0a0f1c",
                color: "#fff",
                confirmButtonColor: "#14b8a6",
            });
            fetchRoles();
            setrname("");
            setOpen(false);
        } catch (err) {
            console.log(err);
        }
    };

    async function updateRole(item) {
        setRid(item.role_id);
        setRname(item.role_name);
        setOpenUpdate(true);
    }

    const saveRole = async (id) => {
        try {
            await updateRoleApi(id, { role_name: Rname });
            await Swal.fire({
                icon: "success",
                title: "Role updated successfully",
                text: "View role list",
                confirmButtonText: "Ok",
                background: "#0a0f1c",
                color: "#fff",
                confirmButtonColor: "#14b8a6",
            });
            fetchRoles();
            setOpenUpdate(false);
            setRname("");
        } catch (err) {
            console.log(err);
        }
    };

    const columns = [
        {
            name: "ID",
            selector: (item, index) => index + 1,
            sortable: true,
            width: "80px",
            cell: (item, index) => (
                <span className="font-mono text-xs font-bold text-slate-500">
                    #{String(index + 1).padStart(2, "0")}
                </span>
            ),
        },
        {
            name: "Role Name",
            selector: item => item.role_name,
            cell: item => (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-xs font-bold text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.1)]">
                    <Shield size={12} className="fill-teal-400/20" />
                    {item.role_name}
                </span>
            ),
            sortable: true,
        },
        {
            name: "Created At",
            selector: item => moment(item.created_at).format("MMM D, YYYY · h:mm a"),
            sortable: true,
            cell: item => (
                <span className="text-sm text-slate-400">
                    {moment(item.created_at).format("MMM D, YYYY · h:mm a")}
                </span>
            ),
        },
        {
            name: "Action",
            width: "120px",
            cell: item => (
                <div className="flex gap-2">
                    <button
                        className="group flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-400"
                        onClick={() => updateRole(item)}
                        title="Edit Role"
                    >
                        <CiEdit size={18} className="transition-transform group-hover:scale-110" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Background Glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        {/* <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            Roles Management
                        </h1> */}
                        <p className="mt-1 text-sm text-slate-400">
                            <span className="text-teal-400 font-semibold">{roles.length}</span> roles registered in the system
                        </p>
                    </div>

                    <button
                        className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
                        onClick={() => setOpen(true)}
                    >
                        <Plus size={16} strokeWidth={3} className="transition-transform group-hover:rotate-90" />
                        Add Role
                    </button>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">

                    {/* Optional: Table Toolbar (Aesthetics) */}
                    <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                            <Shield size={16} className="text-teal-400" />
                            All System Roles
                        </div>
                        <div className="relative hidden sm:block">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search roles..."
                                className="w-48 rounded-lg border border-white/10 bg-white/5 py-1.5 pl-9 pr-3 text-xs text-white outline-none placeholder:text-slate-500 focus:border-teal-500/50 focus:bg-white/10"
                            />
                        </div>
                    </div>

                    <DataTable
                        columns={columns}
                        data={roles}
                        customStyles={tableStyles}
                        pagination
                        highlightOnHover
                        responsive
                        noDataComponent={
                            <div className="py-14 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                                    <Shield size={20} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No roles found</p>
                                <p className="text-xs text-slate-500 mt-1">Click "Add Role" to get started.</p>
                            </div>
                        }
                    />
                </div>

            </div>

            {/* Modals */}
            <RoleAddModal open={open} setOpen={setOpen} rname={rname} setrname={setrname} addRole={addRole} />
            <RoleUpdateModal openUpdate={openUpdate} setOpenUpdate={setOpenUpdate} Rid={Rid} Rname={Rname} setRname={setRname} saveRole={saveRole} />
        </div>
    );
}