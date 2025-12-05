import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, Calendar, Award, ArrowRight, Loader2 } from 'lucide-react';

export default function FixedOrthodonticsPage() {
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
        id: "fellowship-fixed-ortho-001",
        name: "Fellowship in Fixed Orthodontics",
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
                    style={{ backgroundImage: "url('/FixedOrthodonticsPage.png')" }}
                ></div>
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-white/5 z-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">


                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#d4af37] mb-6 text-sm font-medium backdrop-blur-sm">
                        <Award className="h-4 w-4" />
                        Fellowship Program
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight text-white drop-shadow-lg">
                        Fellowship in <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Fixed Orthodontics
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        A comprehensive 12-month program designed to offer a complete education in orthodontics, combining flexible online learning with intensive on-site clinical training.
                    </p>
                </div >
            </div >

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Overview */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-[#0f172a] mb-4 font-serif">Program Overview</h2>
                            <p className="text-slate-600 leading-relaxed">
                                Our 12 months Orthodontic Fellowship program is designed to offer a comprehensive education in orthodontics.
                                We offer the course in two components: <span className="font-semibold text-[#0f172a]">online</span> and <span className="font-semibold text-[#0f172a]">on-site</span>.
                            </p>
                        </section>

                        {/* Online Component */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-lg bg-[#0f172a] flex items-center justify-center text-[#d4af37]">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0f172a]">Online Component</h3>
                            </div>

                            <p className="text-slate-600 mb-6">
                                In this phase we prepare you fully equip with knowledge in orthodontics, we provide recorded lectures, case presentation, step by step procedures. The videos will cover the following:
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Straight wire technique, Theory and Practicals, Demo on models and Demo on Patients",
                                    "450 Cases Power points records for Diagnosis",
                                    "Instrumentation and Armamentarium",
                                    "Diagnosis and Treatment plan",
                                    "Dealing with class1, class2, class3 malocclusions",
                                    "Cephalometrics tracing Practice",
                                    "Biomechanics",
                                    "Growth And Development",
                                    "Model Analysis Practice",
                                    "Removable Appliances Welding",
                                    "Principles of fixed orthodontics",
                                    "Banding Technique & exercises",
                                    "Bonding Technique & exercises",
                                    "Arch Wire Bending Exercises",
                                    "Separators & Elastics Placement",
                                    "Arch wire Placement",
                                    "Permanent Anchorage Preparation",
                                    "Habit Breaking Appliances",
                                    "Soldering technique",
                                    "Retention appliance Making",
                                    "Expansion appliances",
                                    "Applications of auxiliaries",
                                    "Case discussions",
                                    "Surgical orthodontics",
                                    "Recent Advancements"
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3 text-sm text-slate-600">
                                        <CheckCircle className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* On-Site Component */}
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-lg bg-[#0f172a] flex items-center justify-center text-[#d4af37]">
                                    <Calendar className="h-5 w-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0f172a]">On-Site Component</h3>
                            </div>
                            <p className="text-slate-600 leading-relaxed">
                                The on-site component of the fellowship program provides you with the opportunity to apply the knowledge gained during the online phase. This is where you will work directly with patients under the supervision of experienced orthodontists. It’s a crucial part of your training that allows you to refine your clinical skills and apply what you’ve learned in a real clinical setting.
                            </p>
                        </section>

                        {/* Flexible Enrollment */}
                        <section className="bg-linear-to-br from-[#0f172a] to-[#1e293b] p-8 rounded-2xl text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-4 font-serif">Flexible Enrollment</h3>
                                <p className="text-slate-300 leading-relaxed mb-6">
                                    We recognize that everyone’s schedule is different. To accommodate your convenience, we offer flexible enrollment dates throughout the year. You can join the course whenever it suits your schedule.
                                </p>
                                <p className="text-[#d4af37] font-medium italic">
                                    "Balance your personal and professional commitments with your educational goals."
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
                                    <span className="font-semibold text-white text-lg">12 Months</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Course Fee</span>
                                    <span className="font-semibold text-white text-lg">₹{COURSE_DETAILS.amount}</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Format</span>
                                    <span className="font-semibold text-white text-lg">Hybrid</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Certification</span>
                                    <span className="font-semibold text-white text-lg">Fellowship</span>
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
                                Limited seats available for upcoming batch.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div >
    );
}
