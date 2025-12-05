import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Globe, Award, PlayCircle, Video, Ruler, Loader2 } from 'lucide-react';

export default function OnlineFixedOrthodonticsPage() {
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
        id: "online-fixed-ortho-001",
        name: "Online Fixed Orthodontics",
        amount: 500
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
                body: JSON.stringify({
                    amount: COURSE_DETAILS.amount,
                    currency: 'USD'
                })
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
                    style={{ backgroundImage: "url('/OnlineFixedOrthodonticsPage.png')" }}
                ></div>
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-white/5 z-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">


                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#d4af37] mb-6 text-sm font-medium backdrop-blur-sm">
                        <Globe className="h-4 w-4" />
                        Online Program
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight text-white drop-shadow-lg">
                        Online Fixed <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Orthodontics
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        Comprehensive training in fixed orthodontics and straight wire technique. Simplified for general practitioners.
                    </p>
                </div >
            </div >

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Overview */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-[#0f172a] mb-6 font-serif flex items-center gap-3">
                                <Ruler className="h-6 w-6 text-[#d4af37]" />
                                Course Overview
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                This course covers all aspects of clinical orthodontics, from diagnosis and treatment planning to biomechanics and surgical orthodontics. It includes whiteboard lectures, case discussions, and demonstrations on models and patients.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <Clock className="h-5 w-5 text-[#d4af37]" />
                                    <div>
                                        <p className="text-sm text-slate-500">Duration</p>
                                        <p className="font-semibold text-[#0f172a]">1 Year</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <Globe className="h-5 w-5 text-[#d4af37]" />
                                    <div>
                                        <p className="text-sm text-slate-500">Format</p>
                                        <p className="font-semibold text-[#0f172a]">100% Online</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Course Outline */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-[#0f172a] mb-6 font-serif">Course Outline</h2>
                            <div className="grid grid-cols-1 gap-3">
                                {[
                                    "450 Cases Power points records for Diagnosis",
                                    "Introduction to fixed orthodontics and straight wire technique",
                                    "Instrumentation and Armamentarium",
                                    "Diagnosis and Treatment plan",
                                    "Dealing with class1, class2, class3 malocclusions",
                                    "Cephalometrics tracing Practice",
                                    "Biomechanics & Growth And Development",
                                    "Model Analysis Practice on different casts",
                                    "Removable Appliances & Welding Exercises",
                                    "Banding & Bonding Technique exercises",
                                    "Arch Wire Bending Exercises",
                                    "Separators placement Exercises",
                                    "Permanent Anchorage Preparation",
                                    "Habit Breaking Appliances fabrication",
                                    "Soldering technique & Retention appliance Making",
                                    "Expansion appliances",
                                    "Applications of auxiliaries (Elastics, E-Chain, springs)",
                                    "Case discussions & Surgical orthodontics",
                                    "Recent Advancements in Orthodontics"
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                                        <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span className="text-slate-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Course Includes */}
                        <section className="bg-linear-to-br from-[#0f172a] to-[#1e293b] p-8 rounded-2xl text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h2 className="text-2xl font-bold mb-4 font-serif">Course Includes</h2>
                                <ul className="space-y-3 mb-6">
                                    <li className="flex items-start gap-3 text-slate-300">
                                        <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>Whiteboard lecture presentations</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-300">
                                        <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>Case Discussions & Hundreds of pictures</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-300">
                                        <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>Demo on Models & Patients</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-300">
                                        <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>Subtitles in your own language</span>
                                    </li>
                                </ul>
                                <p className="text-slate-400 text-sm italic">
                                    Study material, Seminars, and participation certificate provided at the end of the course.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Video Preview */}
                        <div className="relative group rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 aspect-video">
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/ZWj-WLgHQAc"
                                title="Online Fixed Orthodontics Demo"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="opacity-80 group-hover:opacity-100 transition-opacity"
                            ></iframe>
                        </div>
                        <p className="text-sm text-center text-slate-500 italic">Watch a preview of our course content</p>

                        {/* Enrollment Card */}
                        <div className="bg-[#1e293b] p-8 rounded-2xl shadow-2xl border border-[#d4af37]/30 sticky top-24 overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#d4af37]/20 transition-colors"></div>

                            <div className="text-center mb-8 relative z-10">
                                <p className="text-sm text-slate-400 uppercase tracking-wider font-medium mb-2">{COURSE_DETAILS.name}</p>
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-4xl font-bold text-white">${COURSE_DETAILS.amount}</span>
                                    <span className="text-slate-400">USD</span>
                                </div>
                                <p className="text-sm text-[#d4af37] mt-2 font-medium">12 Months Unlimited Access</p>
                            </div>

                            <div className="space-y-4 mb-8 relative z-10">
                                <div className="flex items-center gap-3 text-sm text-slate-300">
                                    <Video className="h-4 w-4 text-[#d4af37]" />
                                    <span>Comprehensive Video Modules</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-300">
                                    <CheckCircle className="h-4 w-4 text-[#d4af37]" />
                                    <span>Post-Training Support</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-300">
                                    <Award className="h-4 w-4 text-[#d4af37]" />
                                    <span>Certification Included</span>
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
                                Secure payment processing. Instant access upon enrollment.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div >
    );
}
