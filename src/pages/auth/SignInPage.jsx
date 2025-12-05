import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2, ShieldCheck, Eye, EyeOff } from 'lucide-react';

export default function SignInPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.msg || 'Login failed');
            }

            // Store token and redirect
            localStorage.setItem('token', data.token);
            window.dispatchEvent(new Event('auth-change'));
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
                <div className="absolute inset-0 bg-linear-to-br from-slate-900/80 via-transparent to-[#d4af37]/20"></div>
            </div>

            <div className="max-w-[380px] w-full space-y-6 bg-white/95 backdrop-blur-xl p-8 rounded-2xl shadow-2xl shadow-black/20 border border-white/20 relative z-10">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-linear-to-br from-[#d4af37] to-[#f3e5ab] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-[#d4af37]/20 transform rotate-3">
                        <ShieldCheck className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 font-serif tracking-tight">Welcome Back</h2>
                    <p className="mt-2 text-xs text-slate-500">
                        Sign in to access your dashboard
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs text-center border border-red-100 flex items-center justify-center gap-2">
                        <span className="font-semibold">Error:</span> {error}
                    </div>
                )}

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative group">
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-slate-400 group-focus-within:text-[#d4af37] transition-colors" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="pl-9 block w-full rounded-lg border-slate-200 bg-slate-50 focus:bg-white focus:border-[#d4af37] focus:ring-[#d4af37]/20 text-sm py-2.5 transition-all outline-none shadow-sm placeholder:text-slate-400"
                                    placeholder="doctor@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="relative group">
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-slate-400 group-focus-within:text-[#d4af37] transition-colors" />
                                </div>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="pl-9 pr-10 block w-full rounded-lg border-slate-200 bg-slate-50 focus:bg-white focus:border-[#d4af37] focus:ring-[#d4af37]/20 text-sm py-2.5 transition-all outline-none shadow-sm placeholder:text-slate-400"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-[#d4af37] transition-colors focus:outline-none"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-end">
                        <div className="text-xs">
                            <a href="#" className="font-medium text-[#d4af37] hover:text-[#b39025] transition-colors hover:underline decoration-[#d4af37]/30 underline-offset-4">
                                Forgot password?
                            </a>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-linear-to-r from-[#d4af37] to-[#b39025] hover:shadow-lg hover:shadow-[#d4af37]/30 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-[#d4af37] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
                    >
                        {loading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <span className="flex items-center gap-2">
                                Sign in
                                <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                            </span>
                        )}
                    </button>

                    <div className="text-center text-xs pt-4 border-t border-slate-100">
                        <span className="text-slate-500">Don't have an account? </span>
                        <Link to="/signup" className="font-bold text-[#d4af37] hover:text-[#b39025] transition-colors hover:underline decoration-[#d4af37]/30 underline-offset-4">
                            Create Account
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
