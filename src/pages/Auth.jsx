import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User as UserIcon, LogIn, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Auth({ defaultTab = 'login' }) {
    const [tab, setTab] = useState(defaultTab); // 'login', 'signup', 'admin'
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const type = tab === 'admin' ? 'admin' : 'user';
        // In real app, this would validate credentials
        await login(email, password, type);
        navigate(type === 'admin' ? '/admin' : '/');
    };

    return (
        <div className="max-w-md mx-auto mt-12 p-6 md:p-8 bg-white rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-emerald-500 to-teal-400 opacity-10 pointer-events-none"></div>

            <div className="text-center mb-8 relative z-10">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm rotate-3">
                    {tab === 'admin' ? <ShieldCheck className="w-8 h-8" /> : <UserIcon className="w-8 h-8" />}
                </div>
                <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                    {tab === 'login' && 'Welcome Back'}
                    {tab === 'signup' && 'Create Account'}
                    {tab === 'admin' && 'Admin Portal'}
                </h2>
                <p className="text-slate-500 text-sm mt-2 font-medium">
                    {tab === 'login' && 'Enter your details to access your account'}
                    {tab === 'signup' && 'Join the freshest poultry farm today'}
                    {tab === 'admin' && 'Secure access for farm management'}
                </p>
            </div>

            {/* Toggle between User Login and Signup (Hidden in Admin mode) */}
            {tab !== 'admin' && (
                <div className="flex bg-slate-100 p-1 rounded-xl mb-6 relative z-10">
                    <button
                        type="button"
                        onClick={() => setTab('login')}
                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${tab === 'login' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <LogIn className="w-4 h-4" /> Login
                    </button>
                    <button
                        type="button"
                        onClick={() => setTab('signup')}
                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${tab === 'signup' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <UserPlus className="w-4 h-4" /> Sign Up
                    </button>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                <AnimatePresence mode="popLayout">
                    {tab === 'signup' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                required
                                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800 font-medium"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">Email Address</label>
                    <input
                        type="email"
                        placeholder={tab === 'admin' ? "admin@kollipannai.com" : "you@example.com"}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800 font-medium"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 px-1 flex justify-between">
                        Password
                        {tab === 'login' && <span className="text-emerald-600 hover:underline cursor-pointer normal-case">Forgot?</span>}
                    </label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800 font-medium"
                    />
                </div>

                <div className="pt-2">
                    <button type="submit" className={`w-full py-3.5 rounded-xl text-white font-black text-lg transition-all shadow-md active:scale-[0.98] ${tab === 'admin'
                            ? 'bg-slate-900 shadow-slate-900/20 hover:bg-slate-800'
                            : 'bg-emerald-600 shadow-emerald-600/20 hover:bg-emerald-500'
                        }`}>
                        {tab === 'login' && 'Sign In'}
                        {tab === 'signup' && 'Create Account'}
                        {tab === 'admin' && 'Secure Login Demo'}
                    </button>
                </div>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center relative z-10">
                {tab === 'admin' ? (
                    <button onClick={() => setTab('login')} className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center justify-center gap-1 mx-auto">
                        &larr; Back to Customer Login
                    </button>
                ) : (
                    <button onClick={() => setTab('admin')} className="text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider flex items-center justify-center gap-1 mx-auto">
                        <ShieldCheck className="w-3.5 h-3.5" /> Staff Login
                    </button>
                )}
            </div>
        </div>
    );
}
