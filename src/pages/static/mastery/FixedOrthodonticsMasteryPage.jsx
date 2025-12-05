import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, Award, ArrowRight, BookOpen, UserCheck, Loader2 } from 'lucide-react';

export default function FixedOrthodonticsMasteryPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);

    useEffect(() => {
        checkEnrollment();
    }, []);

    const checkEnrollment = async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/payment/my-enrollments`, {
                headers: { 'x-auth-token': token }
            });
            if (res.ok) {
                const data = await res.json();
                const enrolled = data.some(course => course.courseId === COURSE_DETAILS.id);
                setIsEnrolled(enrolled);
            }
        } catch (error) {
            console.error("Error checking enrollment:", error);
        }
    };

    const COURSE_DETAILS = {
        id: "mastery-fixed-ortho-001",
        name: "Fixed Orthodontics Mastery",
        amount: 1
    };

    const handleEnroll = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/signin');
            return;
        }

        // Decode token to get userId
        const getUserIdFromToken = (token) => {
            try {
                const base64Url = token.split('.')[1];
                const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
                    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                }).join(''));
                return JSON.parse(jsonPayload).user.id;
            } catch (e) {
                return null;
            }
        };

        const userId = getUserIdFromToken(token);
        if (!userId) {
            console.error("Invalid token");
            navigate('/signin');
            return;
        }

        setLoading(true);
        try {
            // 1. Create Order
            const orderResponse = await fetch(`${import.meta.env.VITE_API_URL}/payment/create-order`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify({ amount: COURSE_DETAILS.amount })
            });

            if (!orderResponse.ok) throw new Error('Failed to create order');
            const orderData = await orderResponse.json();

            // 2. Initialize Razorpay
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "Fixed Orthodontics",
                description: COURSE_DETAILS.name,
                order_id: orderData.id,
                handler: async function (response) {
                    try {
                        // 3. Verify Payment
                        const verifyResponse = await fetch(`${import.meta.env.VITE_API_URL}/payment/verify`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'x-auth-token': token
                            },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                                courseId: COURSE_DETAILS.id,
                                courseName: COURSE_DETAILS.name,
                                userId: userId,
                                amount: COURSE_DETAILS.amount
                            })
                        });

                        if (verifyResponse.ok) {
                            navigate('/dashboard');
                        } else {
                            alert('Payment verification failed');
                        }
                    } catch (error) {
                        console.error(error);
                        alert('Payment verification failed');
                    }
                },
                prefill: {
                    name: "Doctor Name",
                    email: "doctor@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#d4af37"
                }
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();
        } catch (error) {
            console.error(error);
            alert('Enrollment failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-slate-900 text-white pt-32 pb-20 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-80 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('/FixedOrthodonticsMasteryPage.png')" }}
                ></div>
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-white/5 z-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">


                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#d4af37] mb-6 text-sm font-medium backdrop-blur-sm">
                        <Award className="h-4 w-4" />
                        Mastery Program
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight text-white drop-shadow-lg">
                        Fixed Orthodontics <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Mastery Course
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        A comprehensive 6-day program designed to master the straight wire technique and advanced orthodontic procedures.
                    </p>
                </div >
            </div >

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Overview */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-[#0f172a] mb-4 font-serif">Course Overview</h2>
                            <div className="flex flex-col gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <Clock className="h-5 w-5 text-[#d4af37]" />
                                    <p className="text-sm text-slate-700">
                                        <span className="font-bold">Duration:</span> 6 Days
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <UserCheck className="h-5 w-5 text-[#d4af37]" />
                                    <p className="text-sm text-slate-700">
                                        <span className="font-bold">Venue:</span> IDA Dental Academy, Hyderabad-India
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Course Outline */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="h-10 w-10 rounded-lg bg-[#0f172a] flex items-center justify-center text-[#d4af37]">
                                    <BookOpen className="h-5 w-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0f172a]">Course Outline</h3>
                            </div>

                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Introduction to fixed orthodontics and straight wire technique",
                                    "Instrumentation and Armamentarium",
                                    "Diagnosis and Treatment plan",
                                    "Dealing with class1, class2, class3 malocclusions",
                                    "Cephalometrics tracing Practice",
                                    "Biomechanics",
                                    "Growth And Development",
                                    "Model Analysis Practice on different casts",
                                    "Removable Appliances",
                                    "Welding Exercises",
                                    "Principles of fixed orthodontics",
                                    "Banding Technique & exercises",
                                    "Bonding Technique & exercises",
                                    "Arch Wire Bending Exercises",
                                    "Making of Separators",
                                    "Wire Separators and elastic separators placing Exercises on Models & patients",
                                    "Practicing of different Arch wire Placement",
                                    "Permanent Anchorage Preparation with SS Wire Making Exercises",
                                    "Habit Breaking Appliances fabrication",
                                    "Soldering technique",
                                    "Retention appliance Making Exercises",
                                    "Expansion appliances",
                                    "Applications of auxiliaries such as Elastics, E-Chain, open coil springs, closed coil springs, Elastic Modules, Ligature tying",
                                    "Case discussions, dealing with complicated cases",
                                    "Surgical orthodontics",
                                    "Recent Advancements in Orthodontics"
                                ].map((point, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                        <CheckCircle className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Training Highlights */}
                        <section className="bg-linear-to-br from-[#0f172a] to-[#1e293b] p-8 rounded-2xl text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-4 font-serif">Training Highlights</h3>
                                <p className="text-slate-300 leading-relaxed mb-4">
                                    Training shall be extensive hands-on, covering all aspects of clinical orthodontics simplified for general practitioners to practice orthodontics. Post-training support shall be given to participants via online for the next one year.
                                </p>
                                <p className="text-slate-300 leading-relaxed mb-4">
                                    All materials and instruments will be supplied by Indian Dental Academy.
                                </p>
                                <p className="text-slate-300 leading-relaxed">
                                    Study material, CDs, Seminars, and participation certificate provided at the end of the course.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-[#1e293b] p-8 rounded-2xl shadow-2xl border border-[#d4af37]/30 sticky top-24 overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#d4af37]/20 transition-colors"></div>

                            <h3 className="text-2xl font-bold text-white mb-6 font-serif relative z-10">Enrollment Details</h3>

                            <div className="space-y-5 mb-8 relative z-10">
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Course</span>
                                    <span className="font-semibold text-white text-lg text-right">{COURSE_DETAILS.name}</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Duration</span>
                                    <span className="font-semibold text-white text-lg">6 Days</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Format</span>
                                    <span className="font-semibold text-white text-lg">On-site</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Certification</span>
                                    <span className="font-semibold text-white text-lg">Mastery</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Course Fee</span>
                                    <span className="font-semibold text-white text-lg">₹{COURSE_DETAILS.amount}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleEnroll}
                                disabled={loading || isEnrolled}
                                className={`w-full bg-linear-to-r from-[#d4af37] to-[#f3e5ab] text-[#0f172a] font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-[#d4af37]/30 hover:scale-[1.02] transition-all duration-300 relative z-10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${isEnrolled ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : isEnrolled ? (
                                    <>
                                        <CheckCircle className="h-5 w-5" />
                                        Already Enrolled
                                    </>
                                ) : (
                                    <>
                                        Enroll Now
                                        <ArrowRight className="h-5 w-5" />
                                    </>
                                )}
                            </button>

                            <p className="text-xs text-center text-slate-500 mt-4 relative z-10">
                                Contact us for fee structure and upcoming batches.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div >
    );
}
