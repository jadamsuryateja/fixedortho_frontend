import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, BookOpen, Camera, Loader2, ShieldCheck, Calendar, LogOut } from 'lucide-react';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/signin');
                return;
            }

            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/user`, {
                    headers: {
                        'x-auth-token': token
                    }
                });

                if (!res.ok) {
                    throw new Error('Failed to fetch user');
                }

                const data = await res.json();
                setUser(data);
            } catch (error) {
                console.error(error);
                navigate('/signin');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <Loader2 className="h-10 w-10 animate-spin text-[#d4af37]" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-hidden font-sans selection:bg-[#d4af37]/30">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-[#d4af37]/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-full h-[500px] bg-blue-500/5 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-serif tracking-tight">
                        My <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37] animate-shine bg-[length:200%_auto]">Profile</span>
                    </h1>
                    <p className="text-slate-400 mt-3 text-lg font-light max-w-2xl">Manage your personal information and view your account status in one place.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column - Profile Card */}
                    <div className="lg:col-span-4">
                        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 rounded-3xl p-8 text-center sticky top-28 shadow-2xl hover:border-[#d4af37]/30 transition-all duration-500 group">
                            <div className="relative inline-block mb-6 group-hover:scale-105 transition-transform duration-500">
                                <div className="h-36 w-36 rounded-full border-4 border-slate-800 overflow-hidden bg-slate-800 mx-auto shadow-2xl shadow-black/50 relative z-10">
                                    {user.profileImage ? (
                                        <img src={user.profileImage} alt={user.name} className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="h-full w-full flex items-center justify-center bg-slate-800 text-slate-600">
                                            <User className="h-20 w-20" />
                                        </div>
                                    )}
                                </div>
                                <div className="absolute -inset-4 bg-linear-to-r from-[#d4af37]/0 via-[#d4af37]/30 to-[#d4af37]/0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute bottom-1 right-1 bg-[#d4af37] p-2.5 rounded-full text-slate-900 shadow-lg border-4 border-slate-900 z-20">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">{user.name}</h2>
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-8">
                                {user.role || 'Student'}
                            </div>

                            <div className="w-full h-px bg-linear-to-r from-transparent via-slate-700 to-transparent my-6 opacity-50"></div>

                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between text-sm group/item hover:bg-slate-800/30 p-2 rounded-lg transition-colors -mx-2">
                                    <span className="text-slate-500 font-medium">Member Since</span>
                                    <div className="flex items-center gap-2 text-slate-300">
                                        <Calendar className="h-4 w-4 text-slate-600" />
                                        <span className="font-semibold">{new Date(user.date || Date.now()).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-sm group/item hover:bg-slate-800/30 p-2 rounded-lg transition-colors -mx-2">
                                    <span className="text-slate-500 font-medium">Status</span>
                                    <span className="px-2.5 py-1 rounded-md bg-green-500/10 text-green-400 font-bold text-xs flex items-center gap-2 border border-green-500/20">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </span>
                                        Active
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    localStorage.removeItem('token');
                                    window.dispatchEvent(new Event('auth-change'));
                                    navigate('/signin');
                                }}
                                className="w-full mt-8 py-3 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-semibold group/btn"
                            >
                                <LogOut className="h-4 w-4 group-hover/btn:-translate-x-1 transition-transform" />
                                Sign Out
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Account Details */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Personal Info Section */}
                        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 rounded-3xl p-8 shadow-xl hover:border-slate-700 transition-colors duration-300 relative overflow-hidden group">

                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                                <User className="h-32 w-32 text-white" />
                            </div>

                            <div className="flex items-center gap-4 mb-8 relative z-10">
                                <div className="p-3 bg-linear-to-br from-[#d4af37] to-[#f3e5ab] rounded-2xl shadow-lg shadow-[#d4af37]/20 text-slate-900">
                                    <User className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Personal Information</h3>
                                    <p className="text-slate-500 text-sm">Your primary identification details</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                                    <div className="px-5 py-4 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-200 text-sm font-medium flex items-center gap-3 group-hover:border-slate-700 transition-colors">
                                        <User className="h-4 w-4 text-slate-600" />
                                        {user.name}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                                    <div className="px-5 py-4 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-200 text-sm font-medium flex items-center gap-3 group-hover:border-slate-700 transition-colors">
                                        <Mail className="h-4 w-4 text-slate-600" />
                                        {user.email}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>
                                    <div className="px-5 py-4 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-200 text-sm font-medium flex items-center gap-3 group-hover:border-slate-700 transition-colors">
                                        <Phone className="h-4 w-4 text-slate-600" />
                                        {user.phone || 'Not provided'}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Student Class</label>
                                    <div className="px-5 py-4 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-200 text-sm font-medium flex items-center gap-3 group-hover:border-slate-700 transition-colors">
                                        <BookOpen className="h-4 w-4 text-slate-600" />
                                        {user.studentClass || 'Not specified'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info / Security Placeholder */}
                        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 rounded-3xl p-8 shadow-xl hover:border-slate-700 transition-colors duration-300">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400 border border-blue-500/10">
                                    <ShieldCheck className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Security & Privacy</h3>
                                    <p className="text-slate-500 text-sm">Review your account security settings</p>
                                </div>
                            </div>

                            <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                                <p className="text-sm text-blue-300/80 leading-relaxed">
                                    Your personal data is encrypted and stored securely. We prioritize your privacy and do not share your information with third parties without your consent.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
