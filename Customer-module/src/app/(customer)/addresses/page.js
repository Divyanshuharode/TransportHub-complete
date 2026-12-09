"use client";

import { useEffect, useState } from "react";
import { customerApi } from "@/lib/api";

const empty = {
  label: "",
  address_type: "HOME",
  full_name: "",
  mobile_number: "",
  address_line: "",
  city: "",
  state: "",
  pincode: "",
  is_default: false,
};

const typeIcons = {
  HOME: "⌂",
  OFFICE: "🏢",
  WAREHOUSE: "📦",
  OTHER: "📍",
};

export default function Addresses() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [show, setShow] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    customerApi.addresses()
      .then((r) => setItems(r.data || []))
      .catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const closeForm = () => {
    setForm(empty);
    setEditingId(null);
    setShow(false);
  };

  const save = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (editingId) await customerApi.updateAddress(editingId, form);
      else await customerApi.addAddress(form);
      closeForm();
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const edit = (item) => {
    setEditingId(item.address_id);
    setForm({
      label: item.label || "",
      address_type: item.address_type || "OTHER",
      full_name: item.full_name || "",
      mobile_number: item.mobile_number || "",
      address_line: item.address_line || "",
      city: item.city || "",
      state: item.state || "",
      pincode: item.pincode || "",
      is_default: Boolean(item.is_default),
    });
    setShow(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("Delete this address?")) return;
    try {
      await customerApi.deleteAddress(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const fields = [
    ["label", "Label (e.g. Home, Office)"],
    ["full_name", "Contact Name"],
    ["mobile_number", "Mobile Number"],
    ["address_line", "Address"],
    ["city", "City"],
    ["state", "State"],
    ["pincode", "Pincode"],
  ];

  return (
    <>
      <style>{`
                .address-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 20px;
                }
                .address-card-new {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    position: relative;
                    transition: 0.2s;
                }
                .address-card-new:hover {
                    box-shadow: 0 8px 24px rgba(0,0,0,0.06);
                    border-color: var(--brand);
                }
                .address-type-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background: rgba(8,126,120,0.1);
                    color: var(--brand);
                    padding: 5px 12px;
                    border-radius: 999px;
                    font-size: 11px;
                    font-weight: 800;
                    width: fit-content;
                    letter-spacing: 0.5px;
                }
                .address-type-badge.default {
                    background: rgba(47,133,90,0.1);
                    color: #2f855a;
                }
                [data-theme="dark"] .address-type-badge.default {
                    color: #4ade80;
                    background: rgba(74, 222, 128, 0.15);
                }
                .address-name {
                    font-size: 16px;
                    font-weight: 800;
                    color: var(--ink);
                    margin: 0;
                }
                .address-text {
                    font-size: 13.5px;
                    color: var(--muted);
                    line-height: 1.6;
                    margin: 0;
                }
                .address-contact {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13px;
                    color: var(--muted);
                    margin: 0;
                }
                .address-actions {
                    display: flex;
                    gap: 8px;
                    margin-top: auto;
                    padding-top: 12px;
                    border-top: 1px solid var(--line);
                }
                .address-actions button {
                    flex: 1;
                    padding: 8px 12px;
                    font-size: 12px;
                    border-radius: 8px;
                }
                .address-actions .del {
                    color: #b42318;
                }
                .address-actions .del:hover {
                    background: rgba(180,35,24,0.1);
                    border-color: #fecaca;
                }
                .add-address-card {
                    border: 2px dashed var(--card-border);
                    background: var(--bg);
                    border-radius: 16px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 20px;
                    cursor: pointer;
                    transition: 0.2s;
                    color: var(--muted);
                    min-height: 200px;
                }
                .add-address-card:hover {
                    border-color: var(--brand);
                    color: var(--brand);
                    background: rgba(8,126,120,0.05);
                }
                .add-address-card span {
                    font-size: 32px;
                    margin-bottom: 8px;
                }
                .form-modal {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 28px;
                    margin-bottom: 28px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
                }
                .form-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    padding-bottom: 16px;
                    border-bottom: 1px solid var(--line);
                }
                .form-header h2 {
                    margin: 0;
                    font-size: 18px;
                    font-weight: 800;
                    color: var(--ink);
                }
                .form-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                    gap: 18px;
                }
                .span-2 {
                    grid-column: 1 / -1;
                }
                .field label {
                    font-size: 13px;
                    font-weight: 700;
                    color: var(--input-label);
                    margin-bottom: 6px;
                    display: block;
                }
                .field input, .field select {
                    width: 100%;
                    padding: 11px 14px;
                    border: 1px solid var(--input-border);
                    background: var(--input-bg);
                    color: var(--ink);
                    border-radius: 9px;
                    font-size: 14px;
                    transition: 0.2s;
                }
                .field input:focus, .field select:focus {
                    border-color: var(--brand);
                    box-shadow: 0 0 0 3px rgba(8,126,120,0.1);
                    outline: none;
                }
                .checkbox-wrap {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin: 16px 0;
                    font-size: 14px;
                    color: var(--ink);
                    font-weight: 600;
                    cursor: pointer;
                }
                .checkbox-wrap input {
                    width: 18px;
                    height: 18px;
                    accent-color: var(--brand);
                    cursor: pointer;
                }
            `}</style>

      <div className="page-head">
        <div>
          <div className="eyebrow">SAVED LOCATIONS</div>
          <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800, color: "var(--ink)" }}>Manage Addresses</h1>
          <p className="muted" style={{ margin: 0 }}>Save pickup and delivery addresses.</p>
        </div>
        {!show && (
          <button
            className="btn"
            onClick={() => {
              setForm(empty);
              setEditingId(null);
              setShow(true);
            }}
          >
            ＋ Add Address
          </button>
        )}
      </div>

      {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}

      {show && (
        <form className="form-modal" onSubmit={save}>
          <div className="form-header">
            <h2>{editingId ? "✏️ Edit Address" : "📍 New Address"}</h2>
            <button
              type="button"
              onClick={closeForm}
              style={{
                background: "transparent",
                border: 0,
                fontSize: 20,
                color: "var(--muted)",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          <div className="form-grid">
            {fields.map(([k, l]) => (
              <div className="field" key={k}>
                <label>{l}</label>
                <input
                  required={!["label", "state", "pincode", "mobile_number"].includes(k)}
                  name={k}
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                />
              </div>
            ))}
            <div className="field">
              <label>Type</label>
              <select
                value={form.address_type}
                onChange={(e) => setForm({ ...form, address_type: e.target.value })}
              >
                <option value="HOME">Home</option>
                <option value="OFFICE">Office</option>
                <option value="WAREHOUSE">Warehouse</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
          </div>

          <label className="checkbox-wrap">
            <input
              type="checkbox"
              checked={form.is_default}
              onChange={(e) => setForm({ ...form, is_default: e.target.checked })}
            />
            Set as default address
          </label>

          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button className="btn" disabled={busy}>
              {busy ? "Saving..." : editingId ? "Update Address" : "Save Address"}
            </button>
            <button type="button" className="btn ghost" onClick={closeForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="address-grid">
        {items.map((x) => (
          <div className="address-card-new" key={x.address_id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span className={`address-type-badge ${x.is_default ? "default" : ""}`}>
                {typeIcons[x.address_type] || "📍"} {x.address_type}
                {x.is_default ? " · Default" : ""}
              </span>
            </div>

            <div>
              <h3 className="address-name">{x.label || x.full_name || "Address"}</h3>
              <p className="address-text">{x.address_line}</p>
              <p className="address-text">
                {[x.city, x.state, x.pincode].filter(Boolean).join(", ")}
              </p>
              {x.mobile_number && (
                <p className="address-contact" style={{ marginTop: 8 }}>
                  📞 {x.mobile_number}
                </p>
              )}
            </div>

            <div className="address-actions">
              <button className="btn ghost" onClick={() => edit(x)}>
                Edit
              </button>
              <button className="btn ghost del" onClick={() => remove(x.address_id)}>
                Delete
              </button>
            </div>
          </div>
        ))}

        {!show && (
          <div
            className="add-address-card"
            onClick={() => {
              setForm(empty);
              setEditingId(null);
              setShow(true);
            }}
          >
            <span>＋</span>
            <strong style={{ fontSize: 14 }}>Add New Address</strong>
            <p style={{ fontSize: 12, margin: "4px 0 0", color: "var(--muted)" }}>
              Save a pickup or delivery point
            </p>
          </div>
        )}
      </div>

      {!items.length && !show && (
        <div className="empty" style={{ marginTop: 20 }}>
          No saved addresses yet. Click "Add New Address" to get started.
        </div>
      )}
    </>
  );
}