import { useOrder } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, XCircle, RotateCcw, MapPin, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export default function Orders() {
    const { user } = useAuth();
    const { getUserOrders } = useOrder();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const orders = getUserOrders(user.id);

    const getStatusConfig = (status) => {
        switch (status) {
            case 'delivered':
                return { color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle, label: 'Delivered' };
            case 'cancelled':
                return { color: 'text-red-600', bg: 'bg-red-100', icon: XCircle, label: 'Cancelled' };
            case 'confirmed':
                return { color: 'text-blue-600', bg: 'bg-blue-100', icon: CheckCircle, label: 'Confirmed' };
            case 'pending':
            default:
                return { color: 'text-orange-600', bg: 'bg-orange-100', icon: Clock, label: 'Pending' };
        }
    };

    const handleReorder = (items) => {
        items.forEach(item => {
            // Strip out standard properties that might conflict or just pass as is (CartContext handles quantity inside)
            addToCart(item);
        });
        navigate('/checkout');
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-slate-800 tracking-tight">My Orders</h1>
                <p className="text-slate-500 mt-1">View your past purchases and reorder your favorites.</p>
            </div>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm border-dashed">
                    <Package className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800">No orders yet</h3>
                    <p className="text-slate-500 mt-2">Looks like you haven't made your first purchase.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl outline-none transition-colors shadow-emerald-600/20 shadow-lg"
                    >
                        Start Shopping
                    </button>
                </div>
            ) : (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="space-y-6"
                >
                    {orders.map(order => {
                        const statusConfig = getStatusConfig(order.status);
                        const StatusIcon = statusConfig.icon;
                        const date = new Date(order.date);

                        return (
                            <motion.div
                                variants={itemVariants}
                                key={order.id}
                                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                            >
                                {/* Header */}
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 pb-4 mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center">
                                            <Package className="w-6 h-6 text-emerald-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-lg">Order #{order.id.toString().slice(-6)}</h3>
                                            <p className="text-sm text-slate-500 font-medium">
                                                {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} at {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider ${statusConfig.bg} ${statusConfig.color}`}>
                                        <StatusIcon className="w-4 h-4" />
                                        {statusConfig.label}
                                    </div>
                                </div>

                                {/* Items List */}
                                <div className="mb-6 space-y-3">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center text-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="w-6 h-6 rounded bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm">
                                                    {item.quantity}
                                                </div>
                                                <span className="font-medium text-slate-700">{item.name}</span>
                                            </div>
                                            <span className="font-semibold text-slate-800">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Footer & Reorder */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <MapPin className="w-4 h-4 text-emerald-500" />
                                            <span className="line-clamp-1">{order.customer.address}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <CreditCard className="w-4 h-4 text-emerald-500" />
                                            <span className="capitalize">{order.paymentMethod}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between w-full md:w-auto md:ml-auto gap-6 sm:border-l sm:border-slate-200 sm:pl-6">
                                        <div className="flex flex-col items-start md:items-end">
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Paid</span>
                                            <span className="text-xl font-black text-slate-800">₹{order.total}</span>
                                        </div>

                                        <button
                                            onClick={() => handleReorder(order.items)}
                                            className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-colors shadow-sm"
                                        >
                                            <RotateCcw className="w-4 h-4" />
                                            Reorder
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            )}
        </div>
    );
}
