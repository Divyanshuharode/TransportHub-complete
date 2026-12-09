import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import moment from "moment";
import Swal from "sweetalert2";

import UserViewModal from "./UserViewModal";
import UserUpdateModal from "./UserUpdateModal";
import UserAddModal from "./UserAddModal";

import { CiEdit } from "react-icons/ci";
import { AiFillEye } from "react-icons/ai";
import { TiUserAdd } from "react-icons/ti";
import { FaUsers, FaUserCheck, FaUserTimes } from "react-icons/fa";
import { Search, Filter, ShieldAlert } from "lucide-react";

import { getRoles } from "../../services/role.service";
import {
    getUsers, addUser as addUserApi, deleteUser as deleteUserApi,
    updateUserStatus, updateUser as updateUserApi
} from "../../services/user.service";

// 🔥 Reusable Swal Toast Config
const showToast = (icon, title) => {
    Swal.fire({
        toast: true,
        position: "top-end",
        icon: icon,
        title: title,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: "#0a0f1c",
        color: "#fff",
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });
};

// 🔥 Dark Theme Table Styles (highlightOnHover removed from DataTable)
const tableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    headRow: { style: { backgroundColor: "#050810", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "48px" } },
    headCells: { style: { color: "#94a3b8", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" } },
    rows: {
        style: {
            backgroundColor: "transparent", color: "#cbd5e1", fontSize: "13px", minHeight: "60px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)", outline: "none", "&:focus": { outline: "none" }
        },
        highlightOnHoverStyle: { backgroundColor: "rgba(255, 255, 255, 0.02)", outline: "none" }
    },
    pagination: {
        style: { backgroundColor: "transparent", color: "#94a3b8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "56px" },
        pageButtonsStyle: { color: "#94a3b8", fill: "#94a3b8", "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" }, "&:focus": { outline: "none" } },
    },
    noData: { style: { backgroundColor: "transparent" } },
};

export default function Users() {
    const [users, setUsers] = useState([]);
    const [allRoles, setallRoles] = useState([]);
    const [Role, setRole] = useState("");
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [pass, setpass] = useState("");
    const [open, setOpen] = useState(false);
    const [updateOpen, setUpdateOpen] = useState(false);
    const [updateUserId, setUpdateUserId] = useState(null);
    const [viewOpen, setViewOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const openmodal = () => {
        fetchRoles();
        setOpen(true);
    };

    const fetchUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.data.data);
        } catch (err) {
            console.log(err);
            showToast("error", "Failed to load users");
        }
    };

    const fetchRoles = async () => {
        try {
            const res = await getRoles();
            setallRoles(res.data.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const addUser = async () => {
        try {
            await addUserApi({ full_name: name, email: email, password: pass, role_id: Role });
            showToast("success", "User added successfully");
            await fetchUsers();
            setOpen(false);
        } catch (err) {
            Swal.fire({
                icon: "error", title: "Oops...", text: err.response?.data?.message || "Something went wrong",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
            });
        }
    };

    const deleteuser = async (id) => {
        const result = await Swal.fire({
            title: "Delete User?",
            text: "Are you sure you want to delete this user? This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            cancelButtonText: "Cancel",
            background: "#0a0f1c",
            color: "#fff",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#334155",
            customClass: { popup: 'border border-white/10 rounded-2xl shadow-2xl' }
        });

        if (!result.isConfirmed) return;

        try {
            await deleteUserApi(id);
            showToast("success", "User deleted successfully");
            await fetchUsers();
        } catch (err) {
            console.log(err);
            showToast("error", "Failed to delete user");
        }
    };

    const updateStatusHandler = async (item) => {
        try {
            const newStatus = item.account_status === "Active" ? "Inactive" : "Active";

            const result = await Swal.fire({
                title: `${newStatus === "Active" ? "Activate" : "Deactivate"} User?`,
                text: `Are you sure you want to make this user ${newStatus}?`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, proceed",
                cancelButtonText: "Cancel",
                background: "#0a0f1c",
                color: "#fff",
                confirmButtonColor: "#14b8a6",
                cancelButtonColor: "#334155",
                customClass: { popup: 'border border-white/10 rounded-2xl shadow-2xl' }
            });

            if (!result.isConfirmed) return;

            await updateUserStatus(item.user_id, { account_status: newStatus });
            showToast("success", `User is now ${newStatus}`);
            await fetchUsers();
        } catch (err) {
            console.log(err);
            showToast("error", "Failed to update status");
        }
    };

    function openUpdateModal(item) {
        setUpdateUserId(item.user_id);
        setname(item.full_name);
        setemail(item.email);
        setRole(item.role_id || "");
        setpass("");
        fetchRoles();
        setUpdateOpen(true);
    }

    function openViewModal(uid) {
        setSelectedUserId(uid);
        setViewOpen(true);
    }

    const updateUser = async () => {
        try {
            await updateUserApi(updateUserId, { full_name: name, email: email, password: pass, role_id: Role });
            showToast("success", "User updated successfully");
            await fetchUsers();
            setUpdateOpen(false);
        } catch (err) {
            Swal.fire({
                icon: "error", title: "Error", text: err.response?.data?.message || "Something went wrong",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
            });
        }
    };

    const filteredUsers = users.filter((item) => {
        const matchesSearch = (item.full_name + item.email).toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === "" || item.account_status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalUsers = users.length;
    const activeUsers = users.filter(item => item.account_status === "Active").length;
    const inactiveUsers = users.filter(item => item.account_status === "Inactive").length;

    const columns = [
        {
            name: "ID",
            selector: (item, index) => index + 1,
            sortable: true,
            width: "80px",
            cell: (item, index) => <span className="font-mono text-xs font-bold text-slate-500">#{String(index + 1).padStart(2, "0")}</span>,
        },
        {
            name: "Name",
            selector: item => item.full_name,
            cell: item => (
                <div className="py-2">
                    <p className="font-semibold text-white">{item.full_name}</p>
                    <p className="text-xs text-teal-400 break-all">{item.email}</p>
                </div>
            ),
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Status",
            selector: item => item.account_status,
            cell: item => (
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => updateStatusHandler(item)}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-300 border ${item.account_status === "Active"
                            ? "bg-teal-500/20 border-teal-500/50 shadow-[0_0_10px_rgba(20,184,166,0.3)]"
                            : "bg-slate-800 border-white/10"
                            }`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-300 ${item.account_status === "Active"
                            ? "translate-x-[22px] bg-teal-400"
                            : "translate-x-1 bg-slate-400"
                            }`} />
                    </button>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${item.account_status === "Active" ? "text-teal-400" : "text-slate-400"
                        }`}>
                        {item.account_status}
                    </span>
                </div>
            )
        },
        {
            name: "Created At",
            selector: item => moment(item.created_at).format("MMM D, YYYY · h:mm a"),
            sortable: true,
            cell: item => <span className="text-xs text-slate-400">{moment(item.created_at).format("MMM D, YYYY · h:mm a")}</span>
        },
        {
            name: "Action",
            width: "120px",
            cell: item => (
                <div className="flex items-center gap-2">
                    <button
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300"
                        onClick={() => openViewModal(item.user_id)}
                        title="View user"
                    >
                        <AiFillEye size={16} />
                    </button>
                    <button
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-teal-400 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-300"
                        onClick={() => openUpdateModal(item)}
                        title="Edit user"
                    >
                        <CiEdit size={18} />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        {/* <h1 className="text-2xl font-extrabold tracking-tight text-white">Users Management</h1> */}
                        {/* <p className="mt-1 text-sm text-slate-400">Manage all system users and their access.</p> */}
                    </div>

                    <button
                        className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
                        onClick={openmodal}
                    >
                        <TiUserAdd size={18} className="transition-transform group-hover:scale-110" /> Add User
                    </button>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-blue-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Users</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{totalUsers}</h2>
                            </div>
                            <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400">
                                <FaUsers size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-blue-500/10 blur-2xl" />
                    </div>

                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Active Users</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{activeUsers}</h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                                <FaUserCheck size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-500/10 blur-2xl" />
                    </div>

                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-rose-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Inactive Users</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{inactiveUsers}</h2>
                            </div>
                            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-400">
                                <FaUserTimes size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-rose-500/10 blur-2xl" />
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5 px-5 py-4">
                        <div className="flex items-center gap-2 text-slate-400 text-sm w-full sm:w-auto">
                            <FaUsers size={16} className="text-teal-400" />
                            <span className="font-semibold text-white">All Users</span>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="relative w-full sm:w-auto">
                                <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="w-full appearance-none rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-8 text-xs font-medium text-white outline-none transition-all focus:border-teal-500/50"
                                >
                                    <option value="" className="bg-[#0a0f1c]">All Status</option>
                                    <option value="Active" className="bg-[#0a0f1c]">Active</option>
                                    <option value="Inactive" className="bg-[#0a0f1c]">Inactive</option>
                                </select>
                            </div>

                            <div className="relative w-full sm:w-64">
                                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Search by name or email..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-4 text-xs text-white outline-none transition-all placeholder:text-slate-500 focus:border-teal-500/50 focus:bg-white/10"
                                />
                            </div>
                        </div>
                    </div>

                    <DataTable
                        columns={columns}
                        data={filteredUsers}
                        customStyles={tableStyles}
                        pagination
                        paginationPerPage={5}
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                                    <ShieldAlert size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No users found</p>
                                <p className="text-xs text-slate-500 mt-1">Try adjusting your search or filters.</p>
                            </div>
                        }
                    />
                </div>
            </div>

            <UserAddModal open={open} setOpen={setOpen} name={name} setname={setname} email={email} setemail={setemail} pass={pass} setpass={setpass} allRoles={allRoles} Role={Role} setRole={setRole} addUser={addUser} />
            <UserViewModal open={viewOpen} setOpen={setViewOpen} userId={selectedUserId} />
            <UserUpdateModal open={updateOpen} setOpen={setUpdateOpen} name={name} setname={setname} email={email} setemail={setemail} pass={pass} setpass={setpass} Role={Role} setRole={setRole} allRoles={allRoles} updateUser={updateUser} UserId={updateUserId} />
        </div>
    );
}