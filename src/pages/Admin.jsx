import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useOrder } from '../contexts/OrderContext';
import { useProduct } from '../contexts/ProductContext';
import { Navigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Package, FileText, Database, Plus, Save, CheckCircle, Bird, Activity } from 'lucide-react';

// Initial Mock Data to populate the tables right away
const INITIAL_DAILY = [
    { id: 1, date: '2026-02-21', type: 'collection', item: 'Fresh Eggs', quantity: 200, amount: 0, notes: 'Morning batch' },
    { id: 2, date: '2026-02-21', type: 'sale', item: 'Fresh Eggs', quantity: 15, amount: 1500, notes: 'Sold to local market' },
    { id: 3, date: '2026-02-20', type: 'expense', item: 'Poultry Feed', quantity: 5, amount: 4500, notes: 'Premium grower feed' },
];

const INITIAL_WHOLESALE = [
    { id: 1, buyerName: 'City Supermarket', product: 'Fresh Eggs', date: '2026-02-19', quantity: 500, rate: 8, total: 4000, status: 'paid' },
    { id: 2, buyerName: 'Sunrise Bakery', product: 'Fresh Eggs', date: '2026-02-20', quantity: 300, rate: 8.5, total: 2550, status: 'paid' },
];

export default function Admin() {
    const { user } = useAuth();
    const { orders, updateOrderStatus } = useOrder();
    const { liveStock, updateLiveStock } = useProduct();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [editingLiveBird, setEditingLiveBird] = useState(null);

    // States for Mock Data Storage
    const [dailyEntries, setDailyEntries] = useState(INITIAL_DAILY);
    const [wholesaleOrders, setWholesaleOrders] = useState(INITIAL_WHOLESALE);

    // Form States
    const [dailyForm, setDailyForm] = useState({ date: '', type: 'collection', item: '', quantity: '', amount: '', notes: '' });
    const [wholesaleForm, setWholesaleForm] = useState({ buyerName: '', product: '', date: '', quantity: '', rate: '' });

    if (!user || user.role !== 'admin') {
        return <Navigate to="/login" replace />;
    }

    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'ordered', label: 'Ordered', icon: ShoppingBag },
        { id: 'update', label: 'Update Data', icon: Package },
        { id: 'live', label: 'Live Stock', icon: Bird },
        { id: 'details', label: 'Overall Details', icon: FileText },
        { id: 'stored', label: 'Stored Data', icon: Database },
    ];

    const handleDailySubmit = (e) => {
        e.preventDefault();
        const newEntry = {
            id: Date.now(),
            ...dailyForm,
            quantity: Number(dailyForm.quantity),
            amount: Number(dailyForm.amount)
        };
        setDailyEntries([newEntry, ...dailyEntries]);
        setDailyForm({ date: '', type: 'collection', item: '', quantity: '', amount: '', notes: '' });
        alert('Daily entry saved successfully!');
    };

    const handleWholesaleSubmit = (e) => {
        e.preventDefault();
        const newOrder = {
            id: Date.now(),
            ...wholesaleForm,
            quantity: Number(wholesaleForm.quantity),
            rate: Number(wholesaleForm.rate),
            total: Number(wholesaleForm.quantity) * Number(wholesaleForm.rate),
            status: 'paid'
        };
        setWholesaleOrders([newOrder, ...wholesaleOrders]);
        setWholesaleForm({ buyerName: '', product: '', date: '', quantity: '', rate: '' });
        alert('Wholesale order saved successfully!');
    };

    return (
        <div className="bg-[#F5F7FA] min-h-screen p-4 md:p-8 rounded-[10px] flex flex-col md:flex-row gap-6 animate-slide-down">
            <aside className="w-full md:w-64 shrink-0">
                <div className="card !p-3 flex md:flex-col gap-2 overflow-x-auto scrollbar-none sticky top-24">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${activeTab === tab.id
                                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                        >
                            <tab.icon className="w-5 h-5" />
                            <span className="whitespace-nowrap">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </aside>

            <main className="flex-1 space-y-8">
                {activeTab === 'dashboard' && (
                    <>
                        <h2 className="text-3xl font-extrabold text-[#1F2937] mb-4 tracking-tight">Financial Overview</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="card bg-gradient-to-br from-emerald-600 to-teal-700 text-white !border-transparent shadow-emerald-700/20">
                                <p className="text-emerald-100 font-bold mb-1">Today's Profit</p>
                                <h3 className="text-4xl font-black text-white">₹ 14,350</h3>
                            </div>
                            <div className="card bg-white border-slate-200">
                                <p className="text-slate-600 font-bold mb-1 uppercase tracking-wider text-xs">Total Sales</p>
                                <h3 className="text-3xl font-black text-slate-800">₹ 42,800</h3>
                            </div>
                            <div className="card bg-white border-slate-200">
                                <p className="text-slate-600 font-bold mb-1 uppercase tracking-wider text-xs">Pending Orders</p>
                                <h3 className="text-3xl font-black text-orange-600">
                                    {orders.filter(o => o.status === 'pending').length || 12}
                                </h3>
                            </div>
                        </div>

                        {/* Simple Sales Graph */}
                        <div className="card mt-6">
                            <h3 className="text-xl font-bold mb-4 text-[#1F2937]">Weekly Sales Trend</h3>
                            <div className="flex items-end gap-2 h-48 mt-4 pt-4 border-b border-slate-200 dark:border-slate-700">
                                {[
                                    { day: 'Mon', h: '40%' },
                                    { day: 'Tue', h: '60%' },
                                    { day: 'Wed', h: '45%' },
                                    { day: 'Thu', h: '80%' },
                                    { day: 'Fri', h: '65%' },
                                    { day: 'Sat', h: '95%' },
                                    { day: 'Sun', h: '70%' },
                                ].map((bar, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-emerald-100 dark:bg-emerald-900/30 rounded-t-sm relative flex items-end justify-center group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800/50 transition-colors h-full">
                                            <div
                                                className="w-full bg-emerald-500 rounded-t-sm shadow-sm transition-all duration-500 ease-out"
                                                style={{ height: bar.h }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-semibold text-slate-500">{bar.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card mt-6">
                            <h3 className="text-xl font-bold mb-4 text-[#1F2937]">Low Stock Alerts</h3>
                            <ul className="space-y-3">
                                <li className="flex justify-between items-center p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50">
                                    <span className="font-medium">Premium Poultry Feed</span>
                                    <span className="font-bold">10 left</span>
                                </li>
                                <li className="flex justify-between items-center p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50">
                                    <span className="font-medium">Country Chicken (kg)</span>
                                    <span className="font-bold">15 left</span>
                                </li>
                            </ul>
                        </div>
                    </>
                )}

                {activeTab === 'update' && (
                    <div className="space-y-8">
                        <div className="card">
                            <h3 className="text-2xl font-extrabold mb-6 text-[#1F2937] flex items-center gap-2">
                                <Plus className="w-6 h-6 text-emerald-500" /> Daily Entry (Sales/Expenses)
                            </h3>
                            <form onSubmit={handleDailySubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                                    <input type="date" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={dailyForm.date} onChange={e => setDailyForm({ ...dailyForm, date: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
                                    <select className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left appearance-none"
                                        value={dailyForm.type} onChange={e => setDailyForm({ ...dailyForm, type: e.target.value })}>
                                        <option value="collection">Egg Collection (Stock In)</option>
                                        <option value="sale">Local Sale (Stock Out)</option>
                                        <option value="expense">Expense (Purchase)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Item/Product</label>
                                    <input type="text" required placeholder="e.g. Feed, Eggs" className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={dailyForm.item} onChange={e => setDailyForm({ ...dailyForm, item: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity</label>
                                    <input type="number" min="0" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={dailyForm.quantity} onChange={e => setDailyForm({ ...dailyForm, quantity: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
                                    <input type="number" min="0" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={dailyForm.amount} onChange={e => setDailyForm({ ...dailyForm, amount: e.target.value })} />
                                </div>
                                <div className="md:col-span-2 lg:col-span-3">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Notes</label>
                                    <input type="text" placeholder="Optional details..." className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={dailyForm.notes} onChange={e => setDailyForm({ ...dailyForm, notes: e.target.value })} />
                                </div>
                                <div className="md:col-span-2 lg:col-span-3 flex justify-end">
                                    <button type="submit" className="btn primary flex items-center gap-2">
                                        <Save className="w-4 h-4" /> Save Daily Entry
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="card">
                            <h3 className="text-2xl font-extrabold mb-6 text-[#1F2937] flex items-center gap-2">
                                <Package className="w-6 h-6 text-emerald-500" /> New Wholesale Order
                            </h3>
                            <form onSubmit={handleWholesaleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Buyer Name</label>
                                    <input type="text" required placeholder="e.g. City Supermarket" className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={wholesaleForm.buyerName} onChange={e => setWholesaleForm({ ...wholesaleForm, buyerName: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Product</label>
                                    <input type="text" required placeholder="e.g. Trays/Dozen" className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={wholesaleForm.product} onChange={e => setWholesaleForm({ ...wholesaleForm, product: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                                    <input type="date" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={wholesaleForm.date} onChange={e => setWholesaleForm({ ...wholesaleForm, date: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity</label>
                                    <input type="number" min="1" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={wholesaleForm.quantity} onChange={e => setWholesaleForm({ ...wholesaleForm, quantity: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Rate per unit (₹)</label>
                                    <input type="number" min="0" step="0.5" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                        value={wholesaleForm.rate} onChange={e => setWholesaleForm({ ...wholesaleForm, rate: e.target.value })} />
                                </div>
                                <div className="flex items-end lg:col-span-1">
                                    <button type="submit" className="w-full btn accent flex items-center justify-center gap-2">
                                        <Save className="w-4 h-4" /> Record Sale
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {activeTab === 'stored' && (
                    <div className="space-y-8">
                        <div className="card overflow-hidden bg-white !p-0">
                            <h3 className="text-2xl font-extrabold mb-4 text-[#1F2937] p-6 pb-2">Daily Stored Entries</h3>
                            <div className="overflow-x-auto px-2">
                                <table className="w-full text-left text-sm text-slate-700">
                                    <thead className="bg-slate-50 text-slate-800 font-bold border-y border-slate-200">
                                        <tr>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Type</th>
                                            <th className="p-4">Item</th>
                                            <th className="p-4">Qty</th>
                                            <th className="p-4">Amount</th>
                                            <th className="p-4">Notes</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {dailyEntries.length === 0 ? (
                                            <tr><td colSpan="6" className="p-4 text-center text-slate-500">No entries yet.</td></tr>
                                        ) : dailyEntries.map(entry => (
                                            <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="p-4 whitespace-nowrap font-medium">{entry.date}</td>
                                                <td className="p-4 capitalize">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${entry.type === 'collection' ? 'bg-emerald-100 text-emerald-800' :
                                                        entry.type === 'expense' ? 'bg-rose-100 text-rose-800' :
                                                            'bg-amber-100 text-amber-800'
                                                        }`}>
                                                        {entry.type}
                                                    </span>
                                                </td>
                                                <td className="p-4 font-bold text-slate-800">{entry.item}</td>
                                                <td className="p-4 font-medium">{entry.quantity}</td>
                                                <td className="p-4 font-bold text-emerald-600">₹{entry.amount}</td>
                                                <td className="p-4 max-w-[200px] truncate">{entry.notes || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="card overflow-hidden bg-white !p-0 mt-8">
                            <h3 className="text-2xl font-extrabold mb-4 text-[#1F2937] p-6 pb-2">Wholesale Stored Orders</h3>
                            <div className="overflow-x-auto px-2">
                                <table className="w-full text-left text-sm text-slate-700">
                                    <thead className="bg-slate-50 text-slate-800 font-bold border-y border-slate-200">
                                        <tr>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Buyer</th>
                                            <th className="p-4">Product</th>
                                            <th className="p-4">Qty</th>
                                            <th className="p-4">Rate</th>
                                            <th className="p-4">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {wholesaleOrders.length === 0 ? (
                                            <tr><td colSpan="6" className="p-4 text-center text-slate-500">No orders yet.</td></tr>
                                        ) : wholesaleOrders.map(order => (
                                            <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="p-4 whitespace-nowrap font-medium">{order.date}</td>
                                                <td className="p-4 font-bold text-slate-800">{order.buyerName}</td>
                                                <td className="p-4 font-medium text-slate-700">{order.product}</td>
                                                <td className="p-4 font-medium">{order.quantity}</td>
                                                <td className="p-4 font-bold text-emerald-600">₹{order.rate}</td>
                                                <td className="p-4 font-black text-slate-800 text-base">₹{order.total}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'ordered' && (
                    <div className="space-y-6">
                        <h2 className="text-3xl font-extrabold text-[#1F2937] mb-6 tracking-tight">Incoming Orders</h2>
                        {orders.length === 0 ? (
                            <div className="card text-center py-12 text-slate-500">
                                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                <p>No orders received yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {orders.map(order => (
                                    <div key={order.id} className="card !p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="font-bold text-lg dark:text-white">Order #{order.id.toString().slice(-4)}</h3>
                                                <span className={`px-2 py-0.5 text-xs font-bold rounded-full uppercase ${order.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                                    order.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' :
                                                        'bg-slate-100 text-slate-700'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                                                <strong>Customer:</strong> {order.customer.name} ({order.customer.phone})
                                            </p>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                                <strong>Address:</strong> {order.customer.address}
                                            </p>
                                            <p className="text-sm font-medium dark:text-slate-300">
                                                {order.items.length} items • ₹{order.total} • Paid via {order.paymentMethod.toUpperCase()}
                                            </p>
                                        </div>
                                        {order.status === 'pending' && (
                                            <button
                                                onClick={() => updateOrderStatus(order.id, 'confirmed')}
                                                className="btn primary flex items-center gap-2 whitespace-nowrap"
                                            >
                                                <CheckCircle className="w-4 h-4" /> Confirm Order
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'live' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-3xl font-extrabold text-[#1F2937] tracking-tight">Live Bird Management</h2>
                            <p className="text-sm text-slate-500 bg-white px-3 py-1.5 rounded-[10px] shadow-[0px_2px_8px_rgba(0,0,0,0.05)] border border-slate-100">
                                Updates instantly to Customer view
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {liveStock.map(bird => (
                                <div key={bird.id} className="card bg-white border-slate-200 shadow-sm relative overflow-hidden group">
                                    {/* Action Header */}
                                    <div className="absolute top-4 right-4 z-10">
                                        <button
                                            onClick={() => setEditingLiveBird(bird.id)}
                                            className="bg-white/90 backdrop-blur-sm border border-slate-200 text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm transition-colors"
                                        >
                                            Edit Stock
                                        </button>
                                    </div>

                                    <div className="flex gap-4 mb-4">
                                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                                            <img src={bird.image} alt={bird.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-slate-800 pr-20 leading-tight mb-1">{bird.name}</h3>
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className={`w-2 h-2 rounded-full ${bird.availableBirds > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
                                                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">{bird.status}</span>
                                            </div>
                                            <p className="text-sm text-slate-500 line-clamp-2">{bird.description}</p>
                                        </div>
                                    </div>

                                    {editingLiveBird === bird.id ? (
                                        <form
                                            className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4 space-y-3"
                                            onSubmit={(e) => {
                                                e.preventDefault();
                                                const formData = new FormData(e.target);
                                                updateLiveStock(bird.id, {
                                                    availableBirds: Number(formData.get('availableBirds')),
                                                    avgWeight: Number(formData.get('avgWeight')),
                                                    pricePerKg: Number(formData.get('pricePerKg')),
                                                    status: Number(formData.get('availableBirds')) > 0 ? 'Live' : 'Out of Stock'
                                                });
                                                setEditingLiveBird(null);
                                                alert(`${bird.name} stock updated successfully!`);
                                            }}
                                        >
                                            <div className="grid grid-cols-3 gap-3">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1">Birds Available</label>
                                                    <input type="number" name="availableBirds" min="0" defaultValue={bird.availableBirds} className="w-full btn !bg-white border !border-slate-300 text-left !px-3" required />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1">Avg Wgt (kg)</label>
                                                    <input type="number" name="avgWeight" min="0.1" step="0.1" defaultValue={bird.avgWeight} className="w-full btn !bg-white border !border-slate-300 text-left !px-3" required />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 mb-1">Price/kg (₹)</label>
                                                    <input type="number" name="pricePerKg" min="0" defaultValue={bird.pricePerKg} className="w-full btn !bg-white border !border-slate-300 text-left !px-3" required />
                                                </div>
                                            </div>
                                            <div className="flex gap-2 justify-end pt-2">
                                                <button type="button" onClick={() => setEditingLiveBird(null)} className="btn small bg-white border border-slate-200 text-slate-600 font-bold">Cancel</button>
                                                <button type="submit" className="btn small primary font-bold flex items-center gap-1"><Save className="w-4 h-4" /> Save</button>
                                            </div>
                                        </form>
                                    ) : (
                                        <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-slate-100">
                                            <div className="bg-slate-50 rounded-lg p-2 text-center">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Available</p>
                                                <p className="font-black text-lg text-slate-700">{bird.availableBirds}</p>
                                            </div>
                                            <div className="bg-slate-50 rounded-lg p-2 text-center">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Avg Weight</p>
                                                <p className="font-black text-lg text-slate-700">{bird.avgWeight}kg</p>
                                            </div>
                                            <div className="bg-emerald-50 rounded-lg p-2 text-center border border-emerald-100">
                                                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-0.5">Price/kg</p>
                                                <p className="font-black text-lg text-emerald-700">₹{bird.pricePerKg}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Placeholders for other tabs */}
                {!['dashboard', 'ordered', 'update', 'stored', 'live'].includes(activeTab) && (
                    <div className="card min-h-[400px] flex items-center justify-center">
                        <div className="text-center text-slate-400">
                            <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <h3 className="text-xl font-bold mb-2 text-slate-500 dark:text-slate-400 capitalize">{activeTab} View</h3>
                            <p>This module is under construction in the React migration.</p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
