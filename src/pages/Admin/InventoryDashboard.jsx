import React, { useMemo, useState } from "react";

// RRAC Inventory Dashboard
// - Tailwind CSS based single-file React component
// - Default export component
// - Mock data included; replace with API calls as needed
import Sidebar from '../../components/Admin/Sidebar';
import Header from '../../components/Admin/Header';

export default function RRACInventoryDashboard() {
  // mock inventory data
  const initialData = [
    {
      id: "PRC12345",
      name: "Paracetamol 500mg",
      batch: "B-PRC-001",
      quantity: 500,
      minQuantity: 100,
      expiry: "2026-05-30",
      supplier: "ABC Pharma",
      location: "Warehouse A",
    },
    {
      id: "AMX54321",
      name: "Amoxicillin 250mg",
      batch: "B-AMX-011",
      quantity: 120,
      minQuantity: 50,
      expiry: "2025-11-10",
      supplier: "SunPharma",
      location: "Warehouse B",
    },
    {
      id: "INS10001",
      name: "Insulin Human 100IU/ml",
      batch: "B-INS-2024",
      quantity: 40,
      minQuantity: 20,
      expiry: "2025-09-25",
      supplier: "ColdChain Labs",
      location: "Cold Storage 1",
      coldChain: true,
    },
    {
      id: "VAX20002",
      name: "Influenza Vaccine",
      batch: "B-VAX-778",
      quantity: 15,
      minQuantity: 30,
      expiry: "2025-10-05",
      supplier: "BioMed Inc.",
      location: "Cold Storage 2",
      coldChain: true,
    },
    {
      id: "IBU30003",
      name: "Ibuprofen 200mg",
      batch: "B-IBU-300",
      quantity: 0,
      minQuantity: 50,
      expiry: "2026-03-15",
      supplier: "HealthCorp",
      location: "Warehouse A",
    },
  ];

  const [items, setItems] = useState(initialData);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    batch: "",
    quantity: "",
    expiry: "",
    supplier: "",
    location: "",
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("inventory");

  // Define navigation items for the sidebar
  const navigationItems = [
    { name: 'Dashboard', icon: 'Home', key: 'dashboard' },
    { name: 'Inventory', icon: 'Package', key: 'inventory' },
    { name: 'Orders', icon: 'FileText', key: 'orders' },
    { name: 'Customers', icon: 'Users', key: 'customers' },
    { name: 'Analytics', icon: 'BarChart3', key: 'analytics' },
  ];

  // utility: days until expiry
  const daysUntil = (dateStr) => {
    const today = new Date();
    const d = new Date(dateStr + "T00:00:00");
    const diff = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (filter === "lowstock" && it.quantity > it.minQuantity) return false;
      if (filter === "expired" && daysUntil(it.expiry) >= 0) return false;
      if (filter === "coldchain" && !it.coldChain) return false;
      if (!q) return true;
      return (
        it.name.toLowerCase().includes(q) ||
        it.batch.toLowerCase().includes(q) ||
        it.supplier.toLowerCase().includes(q) ||
        it.id.toLowerCase().includes(q)
      );
    });
  }, [items, query, filter]);

  const addItem = () => {
    if (!form.name || !form.batch) return alert("Please provide name and batch");
    const newItem = {
      id: form.batch + "-" + Math.floor(Math.random() * 9000 + 1000),
      name: form.name,
      batch: form.batch,
      quantity: Number(form.quantity) || 0,
      minQuantity: 10,
      expiry: form.expiry || "2026-12-31",
      supplier: form.supplier || "Unknown",
      location: form.location || "Main Warehouse",
    };
    setItems((s) => [newItem, ...s]);
    setShowAdd(false);
    setForm({ name: "", batch: "", quantity: "", expiry: "", supplier: "", location: "" });
  };

  const removeItem = (id) => {
    if (!confirm("Delete this item?")) return;
    setItems((s) => s.filter((i) => i.id !== id));
  };

  // summary values
  const totalSKUs = items.length;
  const totalQty = items.reduce((a, b) => a + (b.quantity || 0), 0);
  const expiredCount = items.filter((i) => daysUntil(i.expiry) < 0).length;
  const lowStockCount = items.filter((i) => i.quantity <= i.minQuantity).length;

  const handlePageChange = (pageKey) => {
    setActivePage(pageKey);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        navigationItems={navigationItems}
        activePage={activePage}
        onPageChange={handlePageChange}
      />
      
      <div className="flex-1 overflow-auto">
        <Header 
          activePage={activePage}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        
     <main className="p-6">
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="flex gap-3 items-center w-full md:w-auto">
              <input
                className="w-full md:w-96 px-4 py-2 rounded-md border border-gray-200 shadow-sm"
                placeholder="Search by name / batch / supplier / id"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <select
                className="px-3 py-2 rounded-md border"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All items</option>
                <option value="lowstock">Low stock</option>
                <option value="expired">Expired</option>
                <option value="coldchain">Cold chain</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                className="px-4 py-2 bg-white border rounded-md shadow-sm hover:shadow-md"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
              >
                Reset
              </button>

              <button
                className="px-4 py-2 bg-emerald-600 text-white rounded-md shadow hover:opacity-95"
                onClick={() => setShowAdd(true)}
              >
                + Add Item
              </button>
            </div>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <Card title="Total SKUs" value={totalSKUs} />
            <Card title="Total Quantity" value={totalQty} />
            <Card title="Expiring/Expired" value={expiredCount} warning />
            <Card title="Low Stock" value={lowStockCount} warning />
          </div>

          {/* Inventory table */}
          <div className="mt-6 bg-white rounded-md shadow overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Medicine</th>
                  <th className="p-3 text-left">Batch</th>
                  <th className="p-3 text-left">Qty</th>
                  <th className="p-3 text-left">Expiry</th>
                  <th className="p-3 text-left">Supplier</th>
                  <th className="p-3 text-left">Location</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((it) => {
                  const days = daysUntil(it.expiry);
                  const isExpired = days < 0;
                  const isSoon = days >= 0 && days <= 30;
                  const isLow = it.quantity <= it.minQuantity;
                  return (
                    <tr key={it.id} className="border-b">
                      <td className="p-3">
                        <div className="font-medium">{it.name}</div>
                        <div className="text-xs text-gray-500">SKU: {it.id}</div>
                      </td>
                      <td className="p-3">{it.batch}</td>
                      <td className={`p-3 ${isLow ? "text-amber-700 font-semibold" : ""}`}>{it.quantity}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <span>{it.expiry}</span>
                          {isExpired && (
                            <span className="ml-2 text-xs text-red-700 font-semibold">Expired</span>
                          )}
                          {!isExpired && isSoon && (
                            <span className="ml-2 text-xs text-amber-600">Expiring soon ({days}d)</span>
                          )}
                        </div>
                      </td>
                      <td className="p-3">{it.supplier}</td>
                      <td className="p-3">{it.location}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            className="px-2 py-1 border rounded text-sm"
                            onClick={() => alert('Open details for ' + it.name)}
                          >
                            View
                          </button>
                          <button
                            className="px-2 py-1 border rounded text-sm text-red-600"
                            onClick={() => removeItem(it.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-gray-500">No items found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer / Notes */}
          <div className="mt-6 text-sm text-gray-600">
            <p>
              Tip: Use <strong>FEFO</strong> (First Expired, First Out) for expiry-sensitive products such as vaccines and biologics.
            </p>
          </div>
        </main>

        {/* Add Item Modal */}
        {showAdd && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-md shadow-lg w-full max-w-md p-6">
              <h3 className="text-lg font-semibold mb-4">Add Inventory Item</h3>
              <div className="space-y-3">
                <input
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Medicine name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
                <input
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Batch number"
                  value={form.batch}
                  onChange={(e) => setForm((f) => ({ ...f, batch: e.target.value }))}
                />
                <input
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Quantity"
                  type="number"
                  value={form.quantity}
                  onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
                />
                <input
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Expiry (YYYY-MM-DD)"
                  value={form.expiry}
                  onChange={(e) => setForm((f) => ({ ...f, expiry: e.target.value }))}
                />
                <input
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Supplier"
                  value={form.supplier}
                  onChange={(e) => setForm((f) => ({ ...f, supplier: e.target.value }))}
                />
                <input
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Location"
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button className="px-4 py-2 border rounded" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button className="px-4 py-2 bg-emerald-600 text-white rounded" onClick={addItem}>
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Card({ title, value, warning }) {
  return (
    <div className={`p-4 bg-white rounded-md shadow-sm flex flex-col`}>
      <div className="text-sm text-gray-500">{title}</div>
      <div className={`text-2xl font-semibold mt-2 ${warning ? "text-amber-700" : "text-gray-900"}`}>
        {value}
      </div>
    </div>
  );
}