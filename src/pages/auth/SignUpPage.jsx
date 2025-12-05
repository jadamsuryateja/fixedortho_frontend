import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, BookOpen, ArrowRight, Loader2, Camera, CheckCircle, Eye, EyeOff } from 'lucide-react';

export default function SignUpPage() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        studentClass: '',
        profileImage: null
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        if (e.target.name === 'profileImage') {
            const file = e.target.files[0];
            if (file) {
                setFormData({ ...formData, profileImage: file });
                const url = URL.createObjectURL(file);
                setPreviewUrl(url);
            }
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current.click();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('email', formData.email);
            data.append('password', formData.password);
            data.append('phone', formData.phone);
            data.append('studentClass', formData.studentClass);
            if (formData.profileImage) {
                data.append('profileImage', formData.profileImage);
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
                method: 'POST',
                body: data
            });

            const resData = await response.json();

            if (!response.ok) {
                throw new Error(resData.msg || 'Registration failed');
            }

            // Store token and redirect
            localStorage.setItem('token', resData.token);
            window.dispatchEvent(new Event('auth-change'));
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-0 sm:p-4 py-0 sm:py-12 relative overflow-hidden bg-slate-50">
            {/* Background Decoration */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px]"></div>
            </div>

            {/* Main Card */}
            <div className="w-full max-w-3xl bg-white sm:rounded-2xl rounded-none overflow-hidden flex flex-col lg:flex-row relative z-10 shadow-xl overflow-y-auto max-h-screen sm:max-h-full">

                {/* Left Side - Visual Panel */}
                <div className="lg:w-5/12 bg-[#0f172a] relative overflow-hidden p-6 lg:p-8 flex flex-col justify-between min-h-[140px] lg:min-h-full shrink-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-linear-to-br from-[#0f172a]/90 via-[#0f172a]/80 to-[#d4af37]/20"></div>

                    <div className="relative z-10">
                        <div className="h-10 w-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 lg:mb-6 border border-white/20 shadow-lg shadow-black/20">
                            <BookOpen className="h-5 w-5 text-[#d4af37]" />
                        </div>
                        <h2 className="text-xl lg:text-2xl font-bold font-serif text-white mb-2 lg:mb-3 leading-tight">
                            Join the <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                                Elite Circle
                            </span>
                        </h2>
                        <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                            Access world-class resources, mentorship, and a community of dedicated orthodontic professionals.
                        </p>
                    </div>

                    <div className="relative z-10 mt-8 hidden lg:block">


                        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                            <div className="flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-[#d4af37] mt-0.5" />
                                <div>
                                    <h4 className="text-white text-xs font-bold">Certified Excellence</h4>
                                    <p className="text-slate-400 text-[10px] mt-0.5">Our programs are recognized globally for their comprehensive curriculum.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="lg:w-7/12 p-6 lg:p-8 bg-white">
                    <div className="max-w-sm mx-auto">
                        <div className="text-center mb-6">
                            <h3 className="text-xl font-bold text-slate-900 font-serif">Create Account</h3>
                            <p className="text-slate-500 text-xs mt-1">Begin your journey with us today</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-2 rounded-lg text-xs border border-red-100 flex items-center justify-center gap-2 mb-4">
                                <span className="font-bold">Error:</span> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Profile Avatar Upload */}
                            <div className="flex justify-center -mt-2 mb-4">
                                <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                                    <div className="w-20 h-20 rounded-full bg-slate-50 border-4 border-white shadow-lg shadow-slate-200 overflow-hidden relative">
                                        {previewUrl ? (
                                            <img src={previewUrl} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-100">
                                                <User className="h-8 w-8" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="absolute bottom-0 right-0 bg-[#d4af37] text-white p-1.5 rounded-full shadow-md border-2 border-white group-hover:scale-110 transition-transform">
                                        <Camera className="h-3 w-3" />
                                    </div>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        name="profileImage"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Name */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                        <input
                                            name="name"
                                            type="text"
                                            required
                                            className="w-full pl-8 pr-3 py-2.5 sm:py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all text-sm sm:text-xs font-medium text-slate-700 placeholder:text-slate-400"
                                            placeholder="Dr. John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                        <input
                                            name="phone"
                                            type="tel"
                                            required
                                            className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all text-xs font-medium text-slate-700 placeholder:text-slate-400"
                                            placeholder="+91 98765..."
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Email - Full Width */}
                                <div className="md:col-span-2 space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                        <input
                                            name="email"
                                            type="email"
                                            required
                                            className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all text-xs font-medium text-slate-700 placeholder:text-slate-400"
                                            placeholder="doctor@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Class */}
                                <div className="md:col-span-2 space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Class / Year</label>
                                    <div className="relative">
                                        <BookOpen className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                        <input
                                            name="studentClass"
                                            type="text"
                                            required
                                            className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all text-xs font-medium text-slate-700 placeholder:text-slate-400"
                                            placeholder="e.g. MDS 1st Year"
                                            value={formData.studentClass}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                        <input
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            required
                                            className="w-full pl-8 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all text-xs font-medium text-slate-700 placeholder:text-slate-400"
                                            placeholder="••••••••"
                                            value={formData.password}
                                            onChange={handleChange}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-2.5 text-slate-400 hover:text-[#d4af37] transition-colors focus:outline-none"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-3.5 w-3.5" />
                                            ) : (
                                                <Eye className="h-3.5 w-3.5" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Confirm Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                                        <input
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            required
                                            className="w-full pl-8 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all text-xs font-medium text-slate-700 placeholder:text-slate-400"
                                            placeholder="••••••••"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-2.5 text-slate-400 hover:text-[#d4af37] transition-colors focus:outline-none"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-3.5 w-3.5" />
                                            ) : (
                                                <Eye className="h-3.5 w-3.5" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-linear-to-r from-[#d4af37] to-[#b39025] text-white font-bold py-2.5 rounded-lg shadow-lg shadow-[#d4af37]/30 hover:shadow-xl hover:shadow-[#d4af37]/40 transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                                >
                                    {loading ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <>
                                            Create Account
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="text-center pt-1">
                                <p className="text-slate-500 text-[10px]">
                                    Already have an account?{' '}
                                    <Link to="/signin" className="text-[#d4af37] font-bold hover:underline">
                                        Sign In
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
