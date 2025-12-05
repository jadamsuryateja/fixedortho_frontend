import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, Loader2, LogOut, Users, Clock, Search, Filter, BookOpen, ChevronDown, LayoutDashboard, Menu } from 'lucide-react';

export default function AdminDashboardPage() {
    // Force rebuild
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');
    const navigate = useNavigate();

    const filters = [
        'All',
        'Pending',
        'Fellowship in Fixed Orthodontics',
        'Fixed Orthodontics Mastery Course',
        'Online Fixed Orthodontics',
        'Student Courses'
    ];

    useEffect(() => {
        fetchEnrollments();
    }, []);

    const fetchEnrollments = async () => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            navigate('/admin/login');
            return;
        }

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/enrollments`, {
                headers: {
                    'x-auth-token': token
                }
            });

            if (res.status === 403) {
                alert('Access Denied: Admin only');
                navigate('/admin/login');
                return;
            }

            if (!res.ok) throw new Error('Failed to fetch');

            const data = await res.json();
            setEnrollments(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        const token = localStorage.getItem('adminToken');
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/enrollments/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify({ status })
            });

            if (res.ok) {
                setEnrollments(enrollments.map(e =>
                    e._id === id ? { ...e, status } : e
                ));
            }
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin/login');
    };

    // Stats Calculations
    const totalStudents = enrollments.length;
    const pendingRequests = enrollments.filter(e => e.status === 'pending' || e.status === 'completed').length;

    // Filtered Enrollments
    const filteredEnrollments = enrollments.filter(e => {
        const matchesSearch =
            e.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            e.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            e.courseName?.toLowerCase().includes(searchTerm.toLowerCase());

        let matchesFilter = true;
        if (selectedFilter === 'All') {
            matchesFilter = true;
        } else if (selectedFilter === 'Pending') {
            matchesFilter = e.status === 'pending' || e.status === 'completed';
        } else {
            matchesFilter = e.courseName === selectedFilter;
        }

        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <Loader2 className="h-10 w-10 animate-spin text-[#d4af37]" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-[#d4af37]/30 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-[#d4af37]/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-full h-[500px] bg-blue-500/5 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

            {/* Navbar */}
            <nav className="bg-slate-900/60 backdrop-blur-xl border-b border-slate-800/60 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16 sm:h-20">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 sm:h-10 sm:w-10 bg-linear-to-br from-[#d4af37] to-[#f3e5ab] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/20 transform hover:scale-105 transition-transform duration-300">
                                <LayoutDashboard className="h-5 w-5 sm:h-6 sm:w-6 text-slate-900" />
                            </div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white font-serif tracking-wide">
                                Admin<span className="text-[#d4af37]">Portal</span>
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-xs font-medium text-slate-400">System Online</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-800 hover:bg-red-500/10 border border-slate-700 hover:border-red-500/30 rounded-xl text-slate-300 transition-all duration-300 hover:text-red-400 group"
                            >
                                <LogOut className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                <span className="font-medium text-xs sm:text-sm">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
                    <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-800/60 hover:border-[#d4af37]/30 transition-all duration-500 group shadow-xl hover:shadow-[#d4af37]/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <Users className="h-24 w-24 sm:h-32 sm:w-32 text-white" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4 sm:mb-6">
                                <div>
                                    <p className="text-slate-400 text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">Total Students</p>
                                    <h3 className="text-3xl sm:text-5xl font-bold text-white tracking-tight group-hover:text-[#d4af37] transition-colors">{totalStudents}</h3>
                                </div>
                                <div className="p-3 sm:p-4 bg-blue-500/10 rounded-2xl text-blue-400 border border-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
                                    <Users className="h-6 w-6 sm:h-8 sm:w-8" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm font-medium bg-slate-950/30 px-3 py-1.5 rounded-lg w-fit">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                <span>Active enrollments in database</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-800/60 hover:border-[#d4af37]/30 transition-all duration-500 group shadow-xl hover:shadow-[#d4af37]/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <Clock className="h-24 w-24 sm:h-32 sm:w-32 text-white" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4 sm:mb-6">
                                <div>
                                    <p className="text-slate-400 text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">Pending Requests</p>
                                    <h3 className="text-3xl sm:text-5xl font-bold text-white tracking-tight group-hover:text-[#d4af37] transition-colors">{pendingRequests}</h3>
                                </div>
                                <div className="p-3 sm:p-4 bg-yellow-500/10 rounded-2xl text-yellow-400 border border-yellow-500/10 group-hover:bg-yellow-500/20 transition-colors">
                                    <Clock className="h-6 w-6 sm:h-8 sm:w-8" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-yellow-500/90 text-xs sm:text-sm font-medium bg-yellow-500/5 px-3 py-1.5 rounded-lg w-fit border border-yellow-500/10">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                                </span>
                                <span>Requires your attention</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-slate-800/60 shadow-2xl overflow-hidden flex flex-col">
                    {/* Table Header & Filters */}
                    <div className="p-6 sm:p-8 border-b border-slate-800/60 flex flex-col lg:flex-row justify-between items-center gap-4 sm:gap-6 bg-slate-900/20">
                        <div className="w-full lg:w-auto">
                            <h2 className="text-xl sm:text-2xl font-bold text-white font-serif mb-1">Recent Enrollments</h2>
                            <p className="text-slate-400 text-xs sm:text-sm">Manage student course applications</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">
                            {/* Filter Dropdown */}
                            <div className="relative group w-full sm:w-auto">
                                <Filter className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500 pointer-events-none group-hover:text-[#d4af37] transition-colors" />
                                <ChevronDown className="absolute right-3.5 top-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
                                <select
                                    value={selectedFilter}
                                    onChange={(e) => setSelectedFilter(e.target.value)}
                                    className="appearance-none bg-slate-950/50 border border-slate-700/60 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] block w-full sm:w-64 pl-10 pr-10 p-2.5 sm:p-3 transition-all cursor-pointer hover:bg-slate-900 hover:border-slate-600 outline-none"
                                >
                                    {filters.map((filter) => (
                                        <option key={filter} value={filter}>{filter}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Search Input */}
                            <div className="relative w-full sm:w-auto group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-slate-500 group-hover:text-[#d4af37] transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full sm:w-64 bg-slate-950/50 border border-slate-700/60 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] block pl-11 p-2.5 sm:p-3 transition-all placeholder:text-slate-600 hover:border-slate-600 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead className="bg-slate-950/30 text-slate-400 uppercase text-xs font-bold tracking-wider border-b border-slate-800/60">
                                <tr>
                                    <th className="px-6 py-4 sm:px-8 sm:py-5">Student</th>
                                    <th className="px-6 py-4 sm:px-8 sm:py-5">Course Info</th>
                                    <th className="px-6 py-4 sm:px-8 sm:py-5">Amount</th>
                                    <th className="px-6 py-4 sm:px-8 sm:py-5">Date</th>
                                    <th className="px-6 py-4 sm:px-8 sm:py-5">Status</th>
                                    <th className="px-6 py-4 sm:px-8 sm:py-5 text-right">Approval</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                                {filteredEnrollments.map((enrollment) => (
                                    <tr key={enrollment._id} className="hover:bg-slate-800/30 transition-all duration-200 group">
                                        <td className="px-6 py-4 sm:px-8 sm:py-5">
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-linear-to-br from-slate-800 to-slate-900 flex items-center justify-center text-[#d4af37] font-bold border border-slate-700 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                                    {enrollment.userId?.name?.charAt(0) || 'U'}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-white text-sm sm:text-base group-hover:text-[#d4af37] transition-colors">{enrollment.userId?.name || 'Unknown'}</div>
                                                    <div className="text-xs text-slate-500">{enrollment.userId?.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 sm:px-8 sm:py-5">
                                            <div className="text-slate-300 font-medium text-sm sm:text-base max-w-[150px] sm:max-w-[200px] truncate" title={enrollment.courseName}>{enrollment.courseName}</div>
                                            <div className="inline-flex items-center gap-1 text-[10px] text-slate-500 mt-1 bg-slate-900/50 px-2 py-0.5 rounded border border-slate-800">
                                                <span>ID:</span>
                                                <span className="font-mono">{enrollment.courseId}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 sm:px-8 sm:py-5">
                                            <span className="font-mono font-bold text-[#d4af37] text-sm sm:text-base">₹{enrollment.amount}</span>
                                        </td>
                                        <td className="px-6 py-4 sm:px-8 sm:py-5 text-slate-400 text-xs sm:text-sm">
                                            {new Date(enrollment.date).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 sm:px-8 sm:py-5">
                                            <span className={`inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-bold uppercase border
                                                ${enrollment.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                    enrollment.status === 'rejected' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                        'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                                                {enrollment.status === 'approved' && <Check className="h-3 w-3 mr-1.5" />}
                                                {enrollment.status === 'rejected' && <X className="h-3 w-3 mr-1.5" />}
                                                {enrollment.status === 'pending' && <Clock className="h-3 w-3 mr-1.5" />}
                                                {enrollment.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 sm:px-8 sm:py-5 text-right">
                                            <div className="flex items-center justify-end gap-1 sm:gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => updateStatus(enrollment._id, 'pending')}
                                                    disabled={enrollment.status === 'pending'}
                                                    className="p-1.5 sm:p-2 rounded-lg bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 border border-yellow-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-110 active:scale-95"
                                                    title="Hold / Pending"
                                                >
                                                    <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(enrollment._id, 'approved')}
                                                    disabled={enrollment.status === 'approved'}
                                                    className="p-1.5 sm:p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-110 active:scale-95"
                                                    title="Approve"
                                                >
                                                    <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(enrollment._id, 'rejected')}
                                                    disabled={enrollment.status === 'rejected'}
                                                    className="p-1.5 sm:p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-110 active:scale-95"
                                                    title="Reject"
                                                >
                                                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredEnrollments.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-16 sm:px-8 sm:py-24 text-center text-slate-500">
                                            <div className="flex flex-col items-center gap-3 sm:gap-4">
                                                <div className="h-16 w-16 sm:h-20 sm:w-20 bg-slate-900/50 rounded-full flex items-center justify-center border border-slate-800 shadow-xl">
                                                    <Search className="h-8 w-8 sm:h-10 sm:w-10 text-slate-700" />
                                                </div>
                                                <div>
                                                    <p className="text-base sm:text-lg font-medium text-slate-400">No enrollments found</p>
                                                    <p className="text-xs sm:text-sm text-slate-600 mt-1">Try adjusting your search or filters</p>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
