import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, BookOpen, Sparkles, Zap } from 'lucide-react';

export default function ShortCoursesPage() {
    const navigate = useNavigate();

    const courses = [
        {
            title: "Orthodontic Basics for General Dentists",
            duration: "3 hours",
            description: "Introduction to orthodontic principles and treatment options."
        },
        {
            title: "Effective Communication with Dental Patients",
            duration: "2 hours",
            description: "Strategies for improving patient communication and building rapport."
        },
        {
            title: "Practice Management Essentials",
            duration: "2 hours",
            description: "Tips for efficient dental practice management and organization."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-[#0f172a] text-white pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-linear-to-b from-[#0f172a]/80 to-[#0f172a]"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center text-[#d4af37] hover:text-white transition-colors mb-8 group"
                    >
                        <ArrowRight className="h-4 w-4 mr-2 rotate-180 group-hover:-translate-x-1 transition-transform" />
                        Back
                    </button>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#d4af37] mb-6 text-sm font-medium">
                        <Zap className="h-4 w-4" />
                        Short Courses
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight">
                        Skill <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Enhancement
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        Enhance your skills with our focused short-term programs in Orthodontics. Available both Online & Offline to suit your schedule.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {courses.map((course, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="h-10 w-10 bg-[#0f172a] rounded-lg flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform duration-300">
                                    <BookOpen className="h-5 w-5" />
                                </div>
                                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                                    <Clock className="h-3.5 w-3.5" />
                                    {course.duration}
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-[#0f172a] mb-3 group-hover:text-[#d4af37] transition-colors">
                                {course.title}
                            </h3>

                            <p className="text-slate-600 text-sm leading-relaxed">
                                {course.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="bg-linear-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="h-16 w-16 bg-[#d4af37]/20 rounded-full flex items-center justify-center mx-auto mb-6 text-[#d4af37]">
                            <Sparkles className="h-8 w-8" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-6 font-serif">Interested in these courses?</h2>
                        <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                            We update our short-term programs on a regular basis. Contact us for more details on schedule and enrollment.
                        </p>
                        <button
                            onClick={() => navigate('/contact')}
                            className="btn-gold px-8 py-4 text-lg shadow-xl hover:shadow-[#d4af37]/20"
                        >
                            Contact Us
                        </button>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </div>
            </div>
        </div>
    );
}
