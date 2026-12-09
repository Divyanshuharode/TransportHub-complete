import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import Swal from "sweetalert2";

import { CiEdit } from "react-icons/ci";
import { TiUserAdd } from "react-icons/ti";
import { Users, UserCheck, UserX, UserPlus, User, Eye } from "lucide-react";

import {
    getCustomersApi, totalCustomersApi, activeCustomersApi,
    inActiveCustomersApi, addCustomerApi, updateCustomerApi
} from "../../services/customer.service";

import CustomerAddModal from "./CustomerAddModal";
import CustomerViewModal from "./CustomerViewModal";
import CustomerUpdateModal from "./CustomerUpdateModal";

const tableStyles = {
    table: { style: { backgroundColor: "transparent", overflowX: "hidden" } },
    headRow: { style: { backgroundColor: "#050810", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "48px" } },
    headCells: { style: { color: "#94a3b8", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" } },
    rows: {
        style: {
            backgroundColor: "transparent", color: "#cbd5e1", fontSize: "13px", minHeight: "62px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)", outline: "none", "&:focus": { outline: "none" }
        },
        highlightOnHoverStyle: { backgroundColor: "rgba(255, 255, 255, 0.02)", outline: "none" }
    },
    pagination: {
        style: { backgroundColor: "transparent", color: "#94a3b8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "56px" },
        pageButtonsStyle: { color: "#94a3b8", fill: "#94a3b8", "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" }, "&:focus": { outline: "none" } }
    },
    noData: { style: { backgroundColor: "transparent" } }
};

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

function Customers() {
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openViewModal, setOpenViewModal] = useState(false);
    const [openUpdateModal, setOpenUpdateModal] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [pass, setPass] = useState("");

    const [customer, setCustomer] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const [totalCustomer, setTotalCustomer] = useState(0);
    const [activeCustomer, setActiveCustomer] = useState(0);
    const [inactiveCustomer, setInActiveCustomer] = useState(0);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const results = await Promise.allSettled([
                getCustomersApi(), totalCustomersApi(), activeCustomersApi(), inActiveCustomersApi()
            ]);

            if (results[0].status === "fulfilled") setCustomer(results[0].value.data.data ?? []);
            else { setCustomer([]); console.log(results[0].reason); }

            if (results[1].status === "fulfilled") setTotalCustomer(results[1].value.data.data?.[0]?.totalCustomer ?? 0);
            else { setTotalCustomer(0); console.log(results[1].reason); }

            if (results[2].status === "fulfilled") setActiveCustomer(results[2].value.data.data?.[0]?.activeCustomers ?? 0);
            else { setActiveCustomer(0); console.log(results[2].reason); }

            if (results[3].status === "fulfilled") setInActiveCustomer(results[3].value.data.data?.[0]?.inActiveCustomer ?? 0);
            else { setInActiveCustomer(0); console.log(results[3].reason); }
        } catch (err) {
            console.log(err);
            showToast("error", "Failed to load customers");
        }
    };

    const openAddModel = () => {
        setName(""); setEmail(""); setPhone(""); setPass(""); setOpenAddModal(true);
    };

    const addCustomer = async () => {
        try {
            if (!name || !email || !phone || !pass) return showToast("warning", "Please fill all fields");

            const res = await addCustomerApi({ customer_name: name, email, mobile_number: phone, password: pass });

            if (res.data.success === false) {
                return Swal.fire({
                    icon: "error", title: "Oops...", text: res.data.message || "Customer not added",
                    background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
                });
            }

            showToast("success", "Customer added successfully");
            setOpenAddModal(false);
            setName(""); setEmail(""); setPhone(""); setPass("");
            await fetchCustomers();

        } catch (err) {
            console.log(err);
            Swal.fire({
                icon: "error", title: "Error", text: err.response?.data?.message || "Customer add failed",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
            });
        }
    };

    const updateCustomer = async (customer_id, data) => {
        try {
            const res = await updateCustomerApi(customer_id, data);
            if (res.data.success === false) {
                Swal.fire({
                    icon: "error", title: "Oops...", text: res.data.message || "Customer not updated",
                    background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
                });
                return false;
            }

            showToast("success", "Customer updated successfully");
            await fetchCustomers();
            return true;
        } catch (err) {
            console.log(err);
            Swal.fire({
                icon: "error", title: "Error", text: err.response?.data?.message || "Customer update failed",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
            });
            return false;
        }
    };

    const toggleCustomerStatus = async (row) => {
        try {
            if (row.account_status === "BLOCKED") return;

            const newStatus = row.account_status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
            const isBlocking = newStatus === "BLOCKED";

            const result = await Swal.fire({
                title: isBlocking ? "Deactivate Customer?" : "Activate Customer?",
                text: `Are you sure you want to ${isBlocking ? "deactivate" : "activate"} ${row.customer_name}?`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, proceed",
                cancelButtonText: "Cancel",
                background: "#0a0f1c",
                color: "#fff",
                confirmButtonColor: isBlocking ? "#ef4444" : "#14b8a6",
                cancelButtonColor: "#334155",
                customClass: {
                    popup: 'border border-white/10 rounded-2xl shadow-2xl',
                }
            });

            if (!result.isConfirmed) return;

            const res = await updateCustomerApi(row.customer_id, {
                customer_name: row.customer_name, email: row.email, mobile_number: row.mobile_number, account_status: newStatus
            });

            if (res.data.success === false) {
                return showToast("error", res.data.message || "Status update failed");
            }

            await fetchCustomers();
            showToast("success", `Customer is now ${newStatus}`);

        } catch (err) {
            console.log(err);
            Swal.fire({
                icon: "error", title: "Error", text: err.response?.data?.message || "Status update failed",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6",
            });
        }
    };

    const columns = [
        {
            name: "ID",
            selector: item => item.customer_id,
            sortable: true,
            width: "100px",
            cell: row => <span className="font-mono text-xs font-bold text-slate-500">#{String(row.customer_id).slice(0, 8)}</span>
        },
        {
            name: "Customer Name",
            selector: item => item.customer_name,
            sortable: true,
            cell: item => <span className="font-semibold text-white">{item.customer_name}</span>
        },
        {
            name: "Email",
            selector: item => item.email,
            sortable: true,
            cell: item => <span className="text-xs text-slate-400">{item.email}</span>
        },
        {
            name: "Phone",
            selector: item => item.mobile_number,
            sortable: true,
            cell: item => <span className="text-xs font-medium text-slate-300">{item.mobile_number}</span>
        },
        {
            name: "Role",
            selector: item => item.role,
            sortable: true,
            cell: item => <span className="text-xs text-slate-400">{item.role || "—"}</span>
        },
        {
            name: "Status",
            selector: item => item.account_status,
            sortable: true,
            width: "170px",
            cell: row => {
                const isActive = row.account_status === "ACTIVE";
                const isBlocked = row.account_status === "BLOCKED";
                const isDisabled = isBlocked;

                return (
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => toggleCustomerStatus(row)}
                            disabled={isDisabled}
                            title={isActive ? "Deactivate Customer" : isBlocked ? "Customer is Blocked" : "Activate Customer"}
                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-300 border ${isActive
                                ? "bg-teal-500/20 border-teal-500/50 shadow-[0_0_10px_rgba(20,184,166,0.3)]"
                                : isBlocked
                                    ? "bg-rose-500/20 border-rose-500/50 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                                    : "bg-slate-800 border-white/10"
                                } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-300 ${isActive ? "translate-x-[22px] bg-teal-400" : isBlocked ? "translate-x-1 bg-rose-400" : "translate-x-1 bg-slate-400"
                                    }`}
                            />
                        </button>
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? "text-teal-400" : isBlocked ? "text-rose-400" : "text-slate-400"
                            }`}>
                            {row.account_status}
                        </span>
                    </div>
                );
            }
        },
        {
            name: "Created At",
            selector: item => item.created_at,
            sortable: true,
            cell: item => (
                <span className="text-xs text-slate-500">
                    {item.created_at ? new Date(item.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "-"}
                </span>
            )
        },
        {
            name: "Action",
            width: "120px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => { setSelectedCustomer(row); setOpenViewModal(true); }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300"
                        title="View"
                    >
                        <Eye size={15} />
                    </button>

                    <button
                        onClick={() => { setSelectedCustomer(row); setOpenUpdateModal(true); }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-teal-400 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-300"
                        title="Edit"
                    >
                        <CiEdit size={18} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-4 sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-teal-500/5 blur-[120px]" />

            <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        {/* <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white">
                            <Users size={24} className="text-teal-400" /> Customers
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Manage all registered customers.</p> */}
                    </div>

                    <button onClick={openAddModel} className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]">
                        <TiUserAdd size={18} /> Add Customer
                    </button>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Customers</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{totalCustomer}</h2>
                            </div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300"><Users size={20} /></div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Active Customers</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{activeCustomer}</h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400"><UserCheck size={20} /></div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-rose-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Inactive Customers</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{inactiveCustomer}</h2>
                            </div>
                            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-400"><UserX size={20} /></div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-blue-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">New Customers</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">0</h2>
                            </div>
                            <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400"><UserPlus size={20} /></div>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                            <User size={16} className="text-teal-400" />
                            <span className="font-semibold text-white">All Customers</span>
                        </div>
                        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">{customer.length} Total</span>
                    </div>

                    <DataTable
                        columns={columns}
                        data={customer}
                        customStyles={tableStyles}
                        pagination
                        paginationPerPage={5}
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 bg-slate-800/50 text-slate-500">
                                    <Users size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No customers found</p>
                                <p className="mt-1 text-xs text-slate-500">Click "Add Customer" to get started.</p>
                            </div>
                        }
                    />
                </div>
            </div>

            <CustomerAddModal open={openAddModal} setOpen={setOpenAddModal} name={name} setName={setName} email={email} setEmail={setEmail} phone={phone} setPhone={setPhone} pass={pass} setPass={setPass} addCustomer={addCustomer} />
            <CustomerViewModal open={openViewModal} setOpen={setOpenViewModal} customer={selectedCustomer} />
            <CustomerUpdateModal open={openUpdateModal} setOpen={setOpenUpdateModal} customer={selectedCustomer} updateCustomer={updateCustomer} />
        </div>
    );
}

export default Customers;