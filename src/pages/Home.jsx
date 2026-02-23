import { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { useProduct } from '../contexts/ProductContext';
import { Search, Plus, Minus, ArrowRight, Star, Clock, ChevronRight, Percent } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_CATEGORIES = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'live', name: 'Live Birds', icon: '🐔' },
    { id: 'egg', name: 'Fresh Eggs', icon: '🥚' },
    { id: 'chicken', name: 'Chicken', icon: '🍗' },
    { id: 'feed', name: 'Poultry Feed', icon: '🌾' },
];

const PROMO_BANNERS = [
    { id: 1, title: "Farm Fresh Friday!", desc: "Flat 20% off on all Chicken orders above ₹500.", color: "from-orange-500 to-rose-500", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80" },
    { id: 2, title: "Egg-cellent Deal", desc: "Buy 2 trays of eggs, get free delivery.", color: "from-blue-500 to-cyan-500", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=300&q=80" },
];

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

export default function Home() {
    const { cart, addToCart, updateQuantity } = useCart();
    const { products, liveStock } = useProduct();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [bannerIndex, setBannerIndex] = useState(0);
    const navigate = useNavigate();

    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const allProducts = [...products, ...liveStock];

    const filteredProducts = allProducts.filter(p => {
        const matchFilter = filter === 'all' || p.category === filter;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    // Auto-rotate banners
    useEffect(() => {
        const timer = setInterval(() => {
            setBannerIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="pb-24 max-w-5xl mx-auto space-y-10">
            {/* Search Bar - Sticky on Mobile */}
            <div className="sticky top-[68px] z-40 bg-white/90 backdrop-blur-md pt-2 pb-4 -mx-4 px-4 md:static md:bg-transparent md:pt-0 md:pb-0 md:mx-0 md:px-0">
                <div className="relative group max-w-2xl mx-auto">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for eggs, chicken..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm focus:shadow-md text-lg"
                    />
                </div>
            </div>

            {/* Promo Carousel */}
            {!search && (
                <section>
                    <div className="relative h-48 sm:h-56 rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-900 group">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={bannerIndex}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className={`absolute inset-0 bg-gradient-to-r ${PROMO_BANNERS[bannerIndex].color} flex items-center justify-between p-6 md:p-10`}
                            >
                                <div className="text-white max-w-[60%] z-10">
                                    <h2 className="text-2xl md:text-4xl font-black mb-2 tracking-tight">{PROMO_BANNERS[bannerIndex].title}</h2>
                                    <p className="md:text-lg font-medium opacity-90">{PROMO_BANNERS[bannerIndex].desc}</p>
                                    <button className="mt-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-5 py-2 rounded-full font-bold text-sm transition-colors flex items-center gap-2">
                                        Order Now <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-50 mix-blend-overlay object-cover">
                                    <img src={PROMO_BANNERS[bannerIndex].image} alt="promo" className="w-full h-full object-cover" />
                                </div>
                                {/* Gradient mask */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none"></div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Carousel Indicators */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                            {PROMO_BANNERS.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setBannerIndex(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${i === bannerIndex ? 'bg-white w-6' : 'bg-white/50'}`}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Categories ("What's on your mind?") */}
            {!search && (
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-black text-slate-800">What's on your mind?</h2>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                        {MOCK_CATEGORIES.map((cat, index) => (
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={cat.id}
                                onClick={() => setFilter(cat.id)}
                                className="flex flex-col items-center gap-3 min-w-[80px] group"
                            >
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:shadow-md ${filter === cat.id ? 'bg-emerald-100 ring-2 ring-emerald-500' : 'bg-white border border-slate-100'}`}>
                                    {cat.icon}
                                </div>
                                <span className={`text-sm font-semibold transition-colors ${filter === cat.id ? 'text-emerald-600' : 'text-slate-600 group-hover:text-slate-900'}`}>
                                    {cat.name}
                                </span>
                            </motion.button>
                        ))}
                    </div>
                    <hr className="border-slate-100 mt-2" />
                </section>
            )}

            {/* Product Grid */}
            <section>
                <div className="mb-6">
                    <h2 className="text-2xl font-black text-slate-800">
                        {search ? `Search results for "${search}"` : filter === 'all' ? 'Fresh Deals Near You' : `${MOCK_CATEGORIES.find(c => c.id === filter)?.name}`}
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">{filteredProducts.length} items available</p>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100 border-dashed">
                        <div className="text-4xl mb-3">🔍</div>
                        <h3 className="text-lg font-bold text-slate-800">No products found</h3>
                        <p className="text-slate-500">Try searching for something else or clear filters.</p>
                        <button onClick={() => { setFilter('all'); setSearch(''); }} className="mt-4 text-emerald-600 font-bold hover:underline">Clear all filters</button>
                    </div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {filteredProducts.map(product => {
                            const cartItem = cart.find(item => item.product_id === product.id);
                            const quantity = cartItem ? cartItem.quantity : 0;
                            const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

                            return (
                                <motion.div variants={itemVariants} key={product.id} className="group relative bg-white rounded-3xl p-4 shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 flex flex-col">

                                    {/* Image Section */}
                                    <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-50 mb-4">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        {/* Overlays */}
                                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>

                                        {/* Badges */}
                                        <div className="absolute top-3 inset-x-3 flex justify-between items-start">
                                            {product.badge ? (
                                                <span className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">
                                                    {product.badge}
                                                </span>
                                            ) : <span></span>}
                                            <button className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors shadow-sm">
                                                ♥
                                            </button>
                                        </div>

                                        {/* Discount Tag */}
                                        {discount > 0 && (
                                            <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white bg-blue-600/90 backdrop-blur-sm px-2 py-0.5 rounded text-xs font-bold shadow-sm">
                                                <Percent className="w-3 h-3" /> {discount}% OFF
                                            </div>
                                        )}
                                    </div>

                                    {/* Details Section */}
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex justify-between items-start gap-2 mb-1">
                                            <h3 className="font-bold text-lg text-slate-800 leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2">{product.name}</h3>
                                        </div>

                                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 mb-3">
                                            <span className="flex items-center gap-1 bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                                                <Star className="w-3 h-3 fill-current" /> {product.rating}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> {product.prepTime}
                                            </span>
                                            {product.isLive && (
                                                <span className="flex items-center gap-1 bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded animate-pulse font-bold">
                                                    LIVE
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm text-slate-500 mb-3 line-clamp-2">{product.description}</p>

                                        {/* Live Poultry Specific Details */}
                                        {product.isLive && (
                                            <div className="bg-orange-50 rounded-xl p-3 mb-4 space-y-1.5 border border-orange-100/50">
                                                <div className="flex justify-between text-xs font-medium text-slate-700">
                                                    <span>Avg Weight: <strong className="text-slate-900">{product.avgWeight} kg/bird</strong></span>
                                                    <span>Price: <strong className="text-slate-900">₹{product.pricePerKg}/kg</strong></span>
                                                </div>
                                                <div className="flex justify-between text-xs font-medium text-slate-700">
                                                    <span>Status: <strong className="text-rose-600 flex items-center gap-1 inline-flex"><span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span> {product.status}</strong></span>
                                                    <span>Available: <strong className={product.availableBirds < 10 ? "text-rose-600" : "text-emerald-600"}>{product.availableBirds} Birds</strong></span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Price and Add Button */}
                                        <div className="mt-auto flex items-end justify-between border-t border-dashed border-slate-200 pt-4">
                                            <div>
                                                <div className="flex flex-col gap-0.5">
                                                    {product.isLive ? (
                                                        <>
                                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Est. Total</span>
                                                            <span className="text-xl font-black text-slate-800">₹{(product.avgWeight * product.pricePerKg).toFixed(0)} <span className="text-xs font-semibold text-slate-500">/bird</span></span>
                                                        </>
                                                    ) : (
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xl font-black text-slate-800">₹{product.price}</span>
                                                            {product.originalPrice && (
                                                                <span className="text-sm font-medium text-slate-400 line-through">₹{product.originalPrice}</span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Intelligent Add Button (Swiggy Style) */}
                                            <div className="relative h-10 w-28">
                                                {quantity === 0 ? (
                                                    <button
                                                        onClick={() => addToCart(product)}
                                                        className="absolute inset-0 w-full h-full bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-50 rounded-xl font-black text-sm uppercase tracking-wider shadow-sm transition-colors flex items-center justify-center gap-1"
                                                    >
                                                        Add <Plus className="w-4 h-4 opacity-70" />
                                                    </button>
                                                ) : (
                                                    <div className="absolute inset-0 w-full h-full bg-emerald-600 text-white rounded-xl shadow-md flex items-center justify-between px-1 overflow-hidden">
                                                        <button
                                                            onClick={() => updateQuantity(product.id, -1)}
                                                            className="w-8 h-full flex items-center justify-center hover:bg-emerald-700 active:bg-emerald-800 transition-colors"
                                                        >
                                                            <Minus className="w-4 h-4" />
                                                        </button>
                                                        <span className="font-bold text-sm w-full text-center">
                                                            {quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(product.id, 1)}
                                                            className="w-8 h-full flex items-center justify-center hover:bg-emerald-700 active:bg-emerald-800 transition-colors"
                                                        >
                                                            <Plus className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </section>

            {/* Quick Checkout Floating Bar (Swiggy Style) */}
            <AnimatePresence>
                {cartItemCount > 0 && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:max-w-2xl z-50 pointer-events-none"
                    >
                        <div className="bg-emerald-600 text-white rounded-2xl shadow-2xl p-4 flex items-center justify-between pointer-events-auto cursor-pointer hover:bg-emerald-700 transition-colors" onClick={() => navigate('/checkout')}>
                            <div className="flex flex-col">
                                <span className="font-bold text-sm bg-emerald-800/50 w-fit px-2 py-0.5 rounded">
                                    {cartItemCount} item{cartItemCount > 1 ? 's' : ''} added
                                </span>
                                <span className="font-black text-xl mt-1">₹{cartTotal} <span className="text-emerald-200 text-sm font-medium">plus taxes</span></span>
                            </div>
                            <div className="flex items-center gap-2 font-bold text-lg">
                                View Cart <ArrowRight className="w-5 h-5" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
