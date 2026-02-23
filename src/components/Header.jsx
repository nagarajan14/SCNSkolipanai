import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useOrder } from '../contexts/OrderContext';
import { ShoppingCart, LogIn, LogOut, Bell } from 'lucide-react';

export default function Header() {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const { notifications, markAllRead } = useOrder();
    const [showNotifications, setShowNotifications] = useState(false);
    const navigate = useNavigate();

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between px-5 py-4 bg-emerald-700 shadow-md animate-slide-down transition-colors duration-300">
            <Link to="/" className="m-0 text-white font-extrabold text-2xl tracking-tight hover:opacity-90 transition-opacity">
                SCNS kollipannai
            </Link>
            <nav className="flex items-center gap-2">
                <Link to="/checkout" className="btn small relative text-white hover:bg-emerald-600" title="Checkout">
                    <ShoppingCart className="w-5 h-5" />
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm border-2 border-emerald-700">
                            {cartCount}
                        </span>
                    )}
                </Link>
                {user ? (
                    <>
                        {user.role === 'admin' ? (
                            <Link to="/admin" className="btn small text-white hover:bg-emerald-600 font-bold" title="Admin Dashboard">
                                Admin
                            </Link>
                        ) : (
                            <div className="relative flex items-center">
                                <Link to="/orders" className="btn small font-bold text-emerald-50 hover:text-white bg-emerald-800/50 hover:bg-emerald-800 mr-2 border-transparent transition-colors">
                                    My Orders
                                </Link>
                                <button
                                    onClick={() => {
                                        setShowNotifications(!showNotifications);
                                        if (notifications.some(n => !n.read)) markAllRead();
                                    }}
                                    className="btn small relative text-white hover:bg-emerald-600"
                                    title="Notifications"
                                >
                                    <Bell className="w-5 h-5" />
                                    {notifications.some(n => !n.read) && (
                                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-emerald-700"></span>
                                    )}
                                </button>

                                {showNotifications && (
                                    <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-slide-down text-slate-800">
                                        <div className="p-4 border-b border-slate-100 font-bold text-slate-800">
                                            Notifications
                                        </div>
                                        <div className="max-h-64 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-6 text-center text-slate-500 text-sm">No new notifications</div>
                                            ) : (
                                                notifications.map(n => (
                                                    <div key={n.id} className={`p-4 text-sm border-b border-slate-50 last:border-0 ${!n.read ? 'bg-emerald-50' : ''}`}>
                                                        <p className="text-slate-700">{n.message}</p>
                                                        <span className="text-xs text-slate-400 mt-1 block">
                                                            {new Date(n.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                        <button onClick={handleLogout} className="btn small text-rose-200 hover:text-white hover:bg-rose-500/20" title="Logout">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="btn small text-white hover:bg-emerald-600">
                        <LogIn className="w-5 h-5 mr-1" />
                        Login
                    </Link>
                )}
            </nav>
        </header>
    );
}
