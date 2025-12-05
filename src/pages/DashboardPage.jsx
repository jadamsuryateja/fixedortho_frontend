import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Loader2 } from 'lucide-react';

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
            <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
                <Loader2 className="h-10 w-10 animate-spin text-[#d4af37]" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f172a] pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <div className="h-16 w-16 rounded-full bg-slate-800 border-2 border-[#d4af37] overflow-hidden flex items-center justify-center shadow-lg shadow-[#d4af37]/20">
                            {user?.profileImage ? (
                                <img
                                    src={user.profileImage}
                                    alt={user.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User className="h-8 w-8 text-slate-400" />
                            )}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white font-serif">Welcome, {user?.name}</h1>
                            <p className="text-slate-400">{user?.email}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-800 p-8">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="w-1 h-6 bg-[#d4af37] rounded-full"></span>
                        Enrolled Courses
                    </h2>

                    {enrollments.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {enrollments.map((enrollment) => (
                                <div key={enrollment._id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-[#d4af37]/50 transition-colors group">
                                    <h3 className="font-bold text-lg text-white mb-2 group-hover:text-[#d4af37] transition-colors">{enrollment.courseName}</h3>
                                    <div className="flex justify-between items-center text-sm mb-4">
                                        <span className="text-slate-400">
                                            Purchased on: {new Date(enrollment.date).toLocaleDateString()}
                                        </span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border 
                                            ${enrollment.status === 'approved'
                                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                : enrollment.status === 'rejected'
                                                    ? 'bg-red-500/10 text-red-400 border-red-500/20'
                                                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                            }`}>
                                            {enrollment.status === 'approved' ? 'Approved' :
                                                enrollment.status === 'rejected' ? 'Rejected' :
                                                    'Pending Approval'}
                                        </span>
                                    </div>
                                    <div className="pt-4 border-t border-slate-700">
                                        <button className="w-full py-2.5 bg-linear-to-r from-[#d4af37] to-[#b39025] text-white rounded-lg font-bold text-sm hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
                                            Access Course
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-dashed border-slate-700">
                            <p className="text-slate-400 mb-6">You haven't enrolled in any courses yet.</p>
                            <button
                                onClick={() => navigate('/courses')}
                                className="px-6 py-2.5 bg-[#d4af37] text-white rounded-lg font-bold hover:bg-[#b39025] transition-colors shadow-lg shadow-[#d4af37]/20"
                            >
                                Browse Courses
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
