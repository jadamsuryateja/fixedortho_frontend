import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, Loader2, LogOut, Users, Clock, Search, Filter, BookOpen } from 'lucide-react';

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
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-[#d4af37]/30">
            {/* Navbar */}
            <nav className="bg-slate-900/50 backdrop-blur-xl border-b border-slate-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-linear-to-br from-[#d4af37] to-[#f3e5ab] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/20">
                                <span className="text-slate-900 font-bold text-xl">A</span>
                            </div>
                            <h1 className="text-2xl font-bold text-white font-serif tracking-wide">
                                Admin<span className="text-[#d4af37]">Portal</span>
                            </h1>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 transition-all duration-300 hover:text-white group"
                        >
                            <LogOut className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">

                    <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800 hover:border-[#d4af37]/50 transition-colors duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Students</p>
                                <h3 className="text-3xl font-bold text-white mt-1 group-hover:text-[#d4af37] transition-colors">{totalStudents}</h3>
                            </div>
                            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                                <Users className="h-6 w-6" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                            <span>Active enrollments</span>
                        </div>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800 hover:border-[#d4af37]/50 transition-colors duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Pending Requests</p>
                                <h3 className="text-3xl font-bold text-white mt-1 group-hover:text-[#d4af37] transition-colors">{pendingRequests}</h3>
                            </div>
                            <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-400">
                                <Clock className="h-6 w-6" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-yellow-400 text-sm">
                            <span>Requires attention</span>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
                    {/* Table Header & Filters */}
                    <div className="p-8 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
                        <h2 className="text-2xl font-bold text-white font-serif">Recent Enrollments</h2>

                        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                            {/* Filter Dropdown */}
                            <div className="relative">
                                <Filter className="absolute left-3 top-3 h-4 w-4 text-slate-500 pointer-events-none" />
                                <select
                                    value={selectedFilter}
                                    onChange={(e) => setSelectedFilter(e.target.value)}
                                    className="appearance-none bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent block w-full pl-10 pr-8 p-2.5 transition-all cursor-pointer hover:bg-slate-900"
                                >
                                    {filters.map((filter) => (
                                        <option key={filter} value={filter}>{filter}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>

                            {/* Search Input */}
                            <div className="relative w-full md:w-80">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-slate-500" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search students, courses..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-transparent block w-full pl-11 p-2.5 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-950/50 text-slate-400 uppercase text-xs font-semibold tracking-wider">
                                <tr>
                                    <th className="px-8 py-6">Student</th>
                                    <th className="px-8 py-6">Course Info</th>
                                    <th className="px-8 py-6">Amount</th>
                                    <th className="px-8 py-6">Date</th>
                                    <th className="px-8 py-6">Status</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {filteredEnrollments.map((enrollment) => (
                                    <tr key={enrollment._id} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-[#d4af37] font-bold border border-slate-700">
                                                    {enrollment.userId?.name?.charAt(0) || 'U'}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-white">{enrollment.userId?.name || 'Unknown'}</div>
                                                    <div className="text-sm text-slate-500">{enrollment.userId?.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="text-slate-300 font-medium">{enrollment.courseName}</div>
                                            <div className="text-xs text-slate-500 mt-1">ID: {enrollment.courseId}</div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="font-mono text-[#d4af37]">₹{enrollment.amount}</span>
                                        </td>
                                        <td className="px-8 py-6 text-slate-400">
                                            {new Date(enrollment.date).toLocaleDateString()}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border
                                                ${enrollment.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                    enrollment.status === 'rejected' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                        'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full mr-2 
                                                    ${enrollment.status === 'approved' ? 'bg-emerald-400' :
                                                        enrollment.status === 'rejected' ? 'bg-red-400' :
                                                            'bg-yellow-400'}`}></span>
                                                {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => updateStatus(enrollment._id, 'approved')}
                                                    disabled={enrollment.status === 'approved'}
                                                    className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                                                    title="Approve"
                                                >
                                                    <Check className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(enrollment._id, 'rejected')}
                                                    disabled={enrollment.status === 'rejected'}
                                                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                                                    title="Reject"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredEnrollments.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="px-8 py-16 text-center text-slate-500">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="h-16 w-16 bg-slate-900 rounded-full flex items-center justify-center">
                                                    <Search className="h-8 w-8 text-slate-700" />
                                                </div>
                                                <p>No enrollments found matching your search.</p>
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
