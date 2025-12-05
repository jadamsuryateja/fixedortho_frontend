import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowRight, BookOpen, Video, CheckCircle, PlayCircle, Loader2 } from 'lucide-react';

export default function StudentCoursesPage() {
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
        id: "student-ortho-001",
        name: "Student Orthodontics",
        amount: 100
    };

    const handleEnroll = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/signin');
            return;
        }

        // Decode token to get userId (simple decode, assuming JWT format)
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
                    name: "Student Name", // Ideally fetch user name too
                    email: "student@example.com", // and email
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

    const syllabus = [
        {
            id: 1,
            title: "Introduction",
            content: [
                "Definition, Historical Background",
                "Aims And Objectives Of Orthodontics",
                "Need For Orthodontics Care"
            ]
        },
        {
            id: 2,
            title: "Growth And Development: In General",
            content: [
                "Definition",
                "Growth spurts and Differential growth",
                "Factors influencing growth and Development",
                "Methods of measuring growth",
                "Growth theories (Genetic, Sicher's, Scott's, Moss's, Petrovics, Multifactorial)",
                "Genetic and epigenetic factors in growth",
                "Cephalocaudal gradient in growth"
            ]
        },
        {
            id: 3,
            title: "Morphologic Development Of Craniofacial Structures",
            content: [
                "Methods of bone growth",
                "Prenatal growth of craniofacial structures",
                "Postnatal growth and development of: cranial base, maxilla, mandible, dental arches and occlusion"
            ]
        },
        {
            id: 4,
            title: "Functional Development Of Dental Arches And Occlusion",
            content: [
                "Factors influencing functional development",
                "Forces of occlusion",
                "Wolfe's law of transformation of bone",
                "Trajectories of forces"
            ]
        },
        {
            id: 5,
            title: "Clinical Application Of Growth And Development",
            content: []
        },
        {
            id: 6,
            title: "Malocclusion - In General",
            content: [
                "Concept of normal occlusion",
                "Definition of malocclusion",
                "Description of different types of dental, skeletal and functional malocclusion"
            ]
        },
        {
            id: 7,
            title: "Classification of Malocclusion",
            content: [
                "Principle, description, advantages and disadvantages of classification by:",
                "Angle's",
                "Simon's",
                "Lischer's",
                "Ackerman and Proffitt's"
            ]
        },
        {
            id: 8,
            title: "Normal And Abnormal Function Of Stomatognathic System",
            content: []
        },
        {
            id: 9,
            title: "Etiology Of Malocclusion",
            content: [
                "Definition, importance, classification",
                "Local and general etiological factors",
                "Etiology of: Midline diastema, Spacing, Crowding, Cross-Bite, Class III, Class II, Deep Bite, Open bite"
            ]
        },
        {
            id: 10,
            title: "Diagnosis And Diagnostic Aids",
            content: [
                "Definition, Importance and classification",
                "Case history and clinical examination",
                "Study Models: Importance, uses, preparation, preservation",
                "Intraoral X-rays in orthodontics",
                "Panoramic radiographs: Principles, Advantages, disadvantages, uses",
                "Cephalometrics: Definition, cephalostat, landmarks, analyses (Steiner's, Down's, Tweed's, Ricket's)",
                "Electromyography",
                "Wrist X-rays"
            ]
        },
        {
            id: 11,
            title: "General Principles In Orthodontic Treatment Planning",
            content: ["Dental and skeletal malocclusion"]
        },
        {
            id: 12,
            title: "Anchorage In Orthodontics",
            content: ["Definition, Classification, Types and Stability Of Anchorage"]
        },
        {
            id: 13,
            title: "Biomechanical Principles In Orthodontic Tooth Movement",
            content: [
                "Different types of tooth movements",
                "Tissue response to orthodontic force application",
                "Age factor in orthodontic tooth movement"
            ]
        },
        {
            id: 14,
            title: "Preventive Orthodontics",
            content: [
                "Definition",
                "Different procedures and their limitations"
            ]
        },
        {
            id: 15,
            title: "Interceptive Orthodontics",
            content: [
                "Definition",
                "Different procedures",
                "Serial extractions: Definition, indications, technique, advantages/disadvantages",
                "Role of muscle exercises"
            ]
        },
        {
            id: 16,
            title: "Corrective Orthodontics",
            content: [
                "Definition, treatment planning factors",
                "Model analysis: Pont's, Ashley Howe's, Bolton, Careys, Moyer's",
                "Methods of gaining space: Proximal stripping, arch expansion, extractions",
                "Extractions: indications and selection of teeth"
            ]
        },
        {
            id: 17,
            title: "Orthodontic Appliances",
            content: [
                "General: Requisites, Classification, Force application, Materials (stainless steel, acrylic), Welding/Soldering, Acid etching/bonding",
                "Removable: Components, Clasps, Labial bows, Springs, Expansion appliances (Rapid maxillary expansion)",
                "Fixed: Definition, Indications, Components, Techniques (Edgewise, Begg's, straight wire)",
                "Extraoral: Headgears, chincup, reverse pull headgears",
                "Myofunctional: Muscle exercises, Functional appliances (Activator, Frankels, etc.), Inclined planes",
                "Ethics"
            ]
        },
        {
            id: 18,
            title: "Orthodontic Management Of Cleft Lip And Palate",
            content: []
        },
        {
            id: 19,
            title: "Principles Of Surgical Orthodontics",
            content: [
                "Mandibular Prognathism and Retrognathism",
                "Maxillary Prognathism and Retrognathism",
                "Anterior open bite and deep bite",
                "Cross bite"
            ]
        },
        {
            id: 20,
            title: "Principle, Differential Diagnosis & Methods Of Treatment",
            content: [
                "Midline diastema",
                "Cross bite",
                "Open bite",
                "Deep bite",
                "Spacing",
                "Crowding",
                "Class II - Division 1, Division 2",
                "Class III Malocclusion"
            ]
        },
        {
            id: 21,
            title: "Retention And Relapse",
            content: [
                "Definition, Need for retention",
                "Causes of relapse",
                "Methods of retention",
                "Different types of retention devices",
                "Duration of retention",
                "Theories of retention"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-slate-900 text-white pt-32 pb-20 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-80 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('/StudentCoursesPage.png')" }}
                ></div>
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent to-white/5 z-10"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#d4af37] mb-6 text-sm font-medium backdrop-blur-sm">
                        <GraduationCap className="h-4 w-4" />
                        Student Programs
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight text-white drop-shadow-lg">
                        Student <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Courses
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        Online & Offline Dental education hub for Dentists and Dental students. We are 100% committed to quality Orthodontics education.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Comprehensive E-Learning */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-2xl font-bold text-[#0f172a] mb-6 font-serif">Comprehensive E-Learning</h2>
                            <div className="space-y-6 text-slate-600 leading-relaxed">
                                <p>
                                    Indian Dental Academy is a leader in continuing dental education and skill enhancement programs. We offer a wide range of formats for dental students, backed by a team of expert dental specialists dedicated to teaching current concepts and trends.
                                </p>
                                <p>
                                    We have prepared highly effective educational videos for dental students covering all subjects from the first to the final year. With over <span className="text-[#d4af37] font-bold">700+ videos</span>, our lectures are presented by top lecturers in a simple yet elaborate way for clarity of concepts.
                                </p>
                            </div>
                        </div>

                        {/* Video Section */}
                        <div className="relative group rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900 min-h-[300px]">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-50 group-hover:opacity-40 transition-opacity"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <a
                                    href="https://www.youtube.com/playlist?list=PL4GxLqfq0Wle9L4efDGtl_9scEHKqvHqW"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="h-20 w-20 bg-[#d4af37] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform"
                                >
                                    <PlayCircle className="h-10 w-10 fill-current" />
                                </a>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/80 to-transparent">
                                <p className="text-white font-medium">Watch Sample Lectures</p>
                                <p className="text-slate-300 text-sm">Preview our comprehensive video library</p>
                            </div>
                        </div>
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
                                    <span className="font-semibold text-white text-lg">1 Year</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Course Fee</span>
                                    <span className="font-semibold text-white text-lg">${COURSE_DETAILS.amount} USD</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-700/50">
                                    <span className="text-slate-400">Format</span>
                                    <span className="font-semibold text-white text-lg">Online</span>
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
                                Instant access upon enrollment.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Syllabus Section */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4 font-serif">Course Syllabus</h2>
                        <div className="h-1 w-24 bg-[#d4af37] mx-auto rounded-full"></div>
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                        {syllabus.map((item) => (
                            <div key={item.id} className="break-inside-avoid mb-6 bg-white rounded-xl p-5 shadow-sm border border-[#d4af37]/40 hover:border-[#d4af37] hover:shadow-md transition-all duration-300">
                                <div className="flex items-start gap-4 mb-3">
                                    <div className="h-8 w-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center shrink-0 text-[#d4af37] font-bold text-sm">
                                        {item.id}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                                        {item.title}
                                    </h3>
                                </div>
                                {item.content.length > 0 && (
                                    <ul className="space-y-1.5 ml-12">
                                        {item.content.map((point, index) => (
                                            <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37] mt-1.5 shrink-0"></span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Section: Premium Content Banner */}
                <div className="bg-linear-to-br from-[#0f172a] to-[#1e293b] p-8 lg:p-12 rounded-2xl text-white relative overflow-hidden">
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
                        <div className="flex-1 max-w-xl">
                            <h3 className="text-2xl font-bold mb-4 font-serif flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <Video className="h-6 w-6 text-[#d4af37]" />
                                </div>
                                Premium Content
                            </h3>
                            <p className="text-slate-300 leading-relaxed">
                                Unlock the full potential of your dental education with our premium resources designed for excellence. Get access to exclusive content and expert guidance.
                            </p>
                        </div>

                        <div className="flex-1 w-full lg:w-auto">
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                <li className="flex items-start gap-3 text-slate-300 text-sm">
                                    <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0" />
                                    <span>High quality content lectures</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 text-sm">
                                    <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0" />
                                    <span>Professional production quality</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 text-sm">
                                    <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0" />
                                    <span>For Indian & international students</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 text-sm">
                                    <CheckCircle className="h-5 w-5 text-[#d4af37] shrink-0" />
                                    <span>Comprehensive subject coverage</span>
                                </li>
                            </ul>
                        </div>

                        <div className="shrink-0 w-full lg:w-auto">
                            <button
                                onClick={() => navigate('/contact')}
                                className="w-full lg:w-auto btn-gold px-8 py-4 text-base font-bold shadow-lg whitespace-nowrap"
                            >
                                Get Access Now
                            </button>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                </div>
            </div>
        </div>
    );
}
