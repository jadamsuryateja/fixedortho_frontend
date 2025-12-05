import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Loader2, Calendar, Clock, CheckCircle, XCircle, ArrowRight, GraduationCap, Search } from 'lucide-react';

export default function DashboardPage() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/signin');
            return;
        }

        try {
            // Fetch User
            const userRes = await fetch(`${import.meta.env.VITE_API_URL}/auth/user`, {
                headers: { 'x-auth-token': token }
            });

            if (!userRes.ok) {
                localStorage.removeItem('token');
                navigate('/signin');
                return;
            }

            const userData = await userRes.json();
            setUser(userData);

            // Fetch Enrollments
            const enrollRes = await fetch(`${import.meta.env.VITE_API_URL}/payment/my-enrollments`, {
                headers: { 'x-auth-token': token }
            });

            if (enrollRes.ok) {
                const enrollData = await enrollRes.json();
                setEnrollments(enrollData);
            }

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <Loader2 className="h-10 w-10 animate-spin text-[#d4af37]" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-hidden font-sans selection:bg-[#d4af37]/30">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-[#d4af37]/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-full h-[500px] bg-blue-500/5 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                    <div className="flex items-center gap-6">
                        <div className="relative group">
                            <div className="h-20 w-20 md:h-24 md:w-24 rounded-full border-4 border-slate-800 overflow-hidden bg-slate-800 shadow-2xl shadow-black/50 relative z-10 group-hover:scale-105 transition-transform duration-500">
                                {user?.profileImage ? (
                                    <img src={user.profileImage} alt={user.name} className="h-full w-full object-cover" />
                                ) : (
                                    <div className="h-full w-full flex items-center justify-center bg-slate-800 text-slate-500">
                                        <User className="h-10 w-10" />
                                    </div>
                                )}
                            </div>
                            <div className="absolute -inset-4 bg-linear-to-r from-[#d4af37]/0 via-[#d4af37]/30 to-[#d4af37]/0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-white font-serif tracking-tight mb-2">
                                Welcome back, <span className="text-[#d4af37]">{user?.name?.split(' ')[0]}</span>
                            </h1>
                            <p className="text-slate-400 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                {user?.email}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate('/courses')}
                        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-all duration-300 border border-slate-700 hover:border-[#d4af37]/30 flex items-center gap-2 group hidden md:flex"
                    >
                        <Search className="h-4 w-4 text-slate-400 group-hover:text-[#d4af37] transition-colors" />
                        Browse More Courses
                    </button>
                </div>

                {/* Dashboard Content */}
                <div className="space-y-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-[#d4af37]/10 rounded-lg text-[#d4af37]">
                            <GraduationCap className="h-6 w-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">My Enrollments</h2>
                    </div>

                    {enrollments.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {enrollments.map((enrollment) => (
                                <div key={enrollment._id} className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-1 border border-slate-800/60 hover:border-[#d4af37]/30 transition-all duration-500 group h-full flex flex-col">
                                    <div className="bg-slate-950/50 rounded-xl p-6 h-full flex flex-col relative overflow-hidden">

                                        {/* Hover Gradient */}
                                        <div className="absolute inset-0 bg-linear-to-br from-[#d4af37]/0 via-[#d4af37]/0 to-[#d4af37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                                        <div className="flex justify-between items-start mb-4 relative z-10">
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider border flex items-center gap-1.5 ${enrollment.status === 'approved'
                                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                : enrollment.status === 'rejected'
                                                    ? 'bg-red-500/10 text-red-400 border-red-500/20'
                                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                                }`}>
                                                {enrollment.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                                                {enrollment.status === 'rejected' && <XCircle className="h-3 w-3" />}
                                                {enrollment.status === 'pending' && <Clock className="h-3 w-3" />}
                                                {enrollment.status}
                                            </span>
                                            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {new Date(enrollment.date).toLocaleDateString()}
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-lg text-white mb-2 leading-tight group-hover:text-[#d4af37] transition-colors relative z-10">
                                            {enrollment.courseName}
                                        </h3>

                                        <p className="text-sm text-slate-400 mb-6 line-clamp-2 relative z-10">
                                            Master this course with comprehensive modules and expert guidance.
                                        </p>

                                        <div className="mt-auto pt-4 border-t border-slate-800/50 relative z-10">
                                            <button className="w-full py-3 rounded-lg bg-[#d4af37] text-slate-900 font-bold text-sm hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all duration-300 transform group-hover:-translate-y-0.5 flex items-center justify-center gap-2">
                                                Access Course <ArrowRight className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 px-6 bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-slate-800/60 border-dashed">
                            <div className="inline-flex p-4 rounded-full bg-slate-800/50 mb-6 text-slate-400">
                                <GraduationCap className="h-10 w-10" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">No Active Enrollments</h3>
                            <p className="text-slate-400 mb-8 max-w-md mx-auto">You haven't enrolled in any courses yet. Start your journey by browsing our available courses.</p>
                            <button
                                onClick={() => navigate('/courses')}
                                className="px-8 py-3.5 bg-linear-to-r from-[#d4af37] to-[#b39025] text-white rounded-xl font-bold hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 mx-auto"
                            >
                                <Search className="h-4 w-4" />
                                Browse Courses
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
