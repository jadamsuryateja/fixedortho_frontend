import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, FileText, Award, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';

export default function ExamCoursesPage() {
    const navigate = useNavigate();

    const exams = [
        {
            country: "United States",
            title: "National Board Dental Examination (NBDE)",
            description: "Indian dentists seeking to practice in the U.S. typically need to pass the NBDE, which is a two-part examination. Part I covers basic biomedical sciences, and Part II focuses on clinical dentistry. After successfully completing these exams, dentists may be required to pass a clinical examination administered by individual states.",
            icon: <Globe className="h-6 w-6" />
        },
        {
            country: "Canada",
            title: "National Dental Examining Board of Canada (NDEB)",
            description: "Dentists must pass the NDEB equivalency process, which consists of written and clinical examinations. The Written Examination (WREB) assesses knowledge, while the Objective Structured Clinical Examination (OSCE) evaluates clinical skills.",
            icon: <Globe className="h-6 w-6" />
        },
        {
            country: "United Kingdom",
            title: "Overseas Registration Examination (ORE)",
            description: "Dentists wishing to practice in the UK need to pass the ORE. It consists of two parts, ORE Part 1 (written multiple-choice questions) and ORE Part 2 (practical Objective Structured Clinical Examinations – OSCE).",
            icon: <Globe className="h-6 w-6" />
        },
        {
            country: "Australia",
            title: "Australian Dental Council (ADC) Examination",
            description: "The ADC examination assesses the knowledge and clinical skills of foreign-trained dentists. It includes a written examination and a practical examination.",
            icon: <Globe className="h-6 w-6" />
        },
        {
            country: "New Zealand",
            title: "New Zealand Dentists Registration Examination (NZDREX)",
            description: "Dentists need to pass the NZDREX to practice in New Zealand. The exam includes both written and clinical components.",
            icon: <Globe className="h-6 w-6" />
        },
        {
            country: "European Union Countries",
            title: "EU Recognition",
            description: "Requirements vary by country, but generally involve language proficiency tests and recognizing qualifications.",
            icon: <Globe className="h-6 w-6" />
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-[#0f172a] text-white pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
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
                        <GraduationCap className="h-4 w-4" />
                        International Practice
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight">
                        Exam <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Preparation Courses
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        Comprehensive preparation for international dental licensing examinations. We help you achieve your dream of practicing globally.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {exams.map((exam, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 bg-[#0f172a] rounded-xl flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform duration-300">
                                    {exam.icon}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-[#d4af37] uppercase tracking-wider">{exam.country}</p>
                                    <h3 className="text-xl font-bold text-[#0f172a] font-serif">{exam.title}</h3>
                                </div>
                            </div>

                            <p className="text-slate-600 leading-relaxed">
                                {exam.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="bg-linear-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="h-16 w-16 bg-[#d4af37]/20 rounded-full flex items-center justify-center mx-auto mb-6 text-[#d4af37]">
                            <Award className="h-8 w-8" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-6 font-serif">Start Your International Journey</h2>
                        <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                            We prepare students for all international exams with expert dentists who are experienced in training for international examinations.
                        </p>
                        <button
                            onClick={() => navigate('/contact')}
                            className="btn-gold px-8 py-4 text-lg shadow-xl hover:shadow-[#d4af37]/20"
                        >
                            Contact Us for Details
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
