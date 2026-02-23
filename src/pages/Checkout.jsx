import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useOrder } from '../contexts/OrderContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useProduct } from '../contexts/ProductContext';
import { CreditCard, Landmark, Banknote, Smartphone } from 'lucide-react';

export default function Checkout() {
    const { cart, clearCart } = useCart();
    const { placeOrder } = useOrder();
    const { user } = useAuth();
    const { reserveLiveBirds } = useProduct();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
    const [paymentMethod, setPaymentMethod] = useState('');
    const [shippingMethod, setShippingMethod] = useState('home');
    const [isSimulatingUPI, setIsSimulatingUPI] = useState(false);

    if (cart.length === 0) return <Navigate to="/" replace />;

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const hasLiveBirds = cart.some(item => item.isLive);

    const handlePlaceOrder = (e) => {
        e?.preventDefault();
        if (!paymentMethod) {
            alert('Please select a payment method.');
            return;
        }

        if (paymentMethod === 'upi') {
            setIsSimulatingUPI(true);
            return; // Wait for UPI flow
        }

        finalizeOrder();
    };

    const finalizeOrder = () => {
        const orderDetails = {
            customer,
            items: cart,
            total,
            paymentMethod,
            shippingMethod,
            hasLiveBirds,
            userId: user ? user.id : 'guest_' + Date.now()
        };
        const orderId = placeOrder(orderDetails);

        if (hasLiveBirds) {
            reserveLiveBirds(cart);
        }

        clearCart();
        alert(`Order #${orderId} placed successfully!`);
        navigate('/orders');
    };

    const upiApps = [
        { id: 'gpay', name: 'Google Pay', color: 'bg-blue-500 hover:bg-blue-600' },
        { id: 'phonepe', name: 'PhonePe', color: 'bg-purple-600 hover:bg-purple-700' },
        { id: 'paytm', name: 'Paytm', color: 'bg-sky-500 hover:bg-sky-600' }
    ];

    if (isSimulatingUPI) {
        return (
            <div className="max-w-md mx-auto mt-10 p-8 card text-center animate-slide-down">
                <Smartphone className="w-16 h-16 mx-auto mb-4 text-emerald-500" />
                <h2 className="text-2xl font-bold dark:text-white mb-2">Complete UPI Payment</h2>
                <p className="text-slate-500 mb-8">Amount to pay: <strong className="text-slate-800 dark:text-white">₹{total}</strong></p>

                <h3 className="font-semibold mb-4 text-slate-700 dark:text-slate-300">Select your app to pay:</h3>
                <div className="space-y-3">
                    {upiApps.map(app => (
                        <button
                            key={app.id}
                            onClick={() => {
                                alert(`Redirecting to ${app.name}... Payment successful!`);
                                finalizeOrder();
                            }}
                            className={`w-full py-4 rounded-xl text-white font-bold transition-all transform hover:scale-[1.02] ${app.color}`}
                        >
                            Pay with {app.name}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => setIsSimulatingUPI(false)}
                    className="mt-6 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 underline"
                >
                    Cancel and change payment method
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 animate-slide-down">
            <div className="flex-1">
                <form id="checkoutForm" onSubmit={handlePlaceOrder} className="space-y-6">
                    <div className="card">
                        <h2 className="text-xl font-bold mb-4 dark:text-white">Shipping Information</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                                <input type="text" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                    value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                                <input type="tel" required className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left"
                                    value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Delivery Address</label>
                                <textarea required rows="3" className="w-full btn !bg-slate-50 dark:!bg-slate-900 border !border-slate-200 dark:!border-slate-700 text-left resize-none"
                                    value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })}></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h2 className="text-xl font-bold mb-4 dark:text-white">Delivery & Pickup Options</h2>
                        {hasLiveBirds && (
                            <div className="bg-orange-50 border border-orange-200 text-orange-800 p-3 rounded-lg mb-4 text-sm font-medium">
                                🐔 Your cart contains <strong className="font-bold">Live Birds</strong>. Please ensure you have transportation for live pickup, or confirm someone is available to receive them if choosing home delivery.
                            </div>
                        )}
                        <div className="flex flex-col sm:flex-row gap-4 mb-2">
                            <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${shippingMethod === 'home' ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600 hover:border-emerald-200'}`}>
                                <input type="radio" name="shipping" value="home" checked={shippingMethod === 'home'} onChange={() => setShippingMethod('home')} className="hidden" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-base">Home Delivery</h3>
                                    <p className="text-xs mt-1 opacity-80">We deliver fresh to your door</p>
                                </div>
                            </label>

                            <label className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${shippingMethod === 'pickup' ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600 hover:border-emerald-200'}`}>
                                <input type="radio" name="shipping" value="pickup" checked={shippingMethod === 'pickup'} onChange={() => setShippingMethod('pickup')} className="hidden" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-base">Live Pickup (Shop)</h3>
                                    <p className="text-xs mt-1 opacity-80">Pick up live stock directly</p>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="card">
                        <h2 className="text-xl font-bold mb-4 dark:text-white">Payment Method</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { id: 'upi', label: 'UPI / PhonePe', icon: Smartphone },
                                { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                                { id: 'bank', label: 'Net Banking', icon: Landmark },
                                { id: 'cod', label: 'Cash on Delivery', icon: Banknote }
                            ].map(method => (
                                <button
                                    key={method.id}
                                    type="button"
                                    onClick={() => setPaymentMethod(method.id)}
                                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${paymentMethod === method.id
                                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400'
                                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-emerald-200 dark:hover:border-emerald-800'
                                        }`}
                                >
                                    <method.icon className="w-5 h-5 flex-shrink-0" />
                                    <span className="font-semibold">{method.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </form>
            </div>

            <div className="w-full md:w-80 shrink-0">
                <div className="card sticky top-24">
                    <h3 className="text-lg font-bold mb-4 dark:text-white">Order Summary</h3>
                    <div className="space-y-4 mb-6">
                        {cart.map(item => (
                            <div key={item.product_id} className="flex justify-between text-sm">
                                <span className="text-slate-600 dark:text-slate-400 truncate pr-4">{item.quantity}x {item.name}</span>
                                <span className="font-medium dark:text-slate-200">₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mb-6">
                        <div className="flex justify-between items-end">
                            <span className="font-bold dark:text-white">Total</span>
                            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">₹{total}</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        form="checkoutForm"
                        className="w-full btn primary py-3 text-lg !rounded-xl"
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}
