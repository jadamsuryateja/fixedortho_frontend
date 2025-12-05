import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, ArrowRight } from 'lucide-react';

export default function MasteryPage() {
    const navigate = useNavigate();

    const programs = [
        {
            title: "Fixed Orthodontics",
            path: "/courses/mastery/fixed-orthodontics",
            description: "Advanced mastery program in fixed orthodontics."
        },
        {
            title: "Orthodontist Assistant Course",
            path: "/courses/mastery/orthodontist-assistant",
            description: "Training program for orthodontist assistants."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-[#0f172a] text-white pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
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
                        <Award className="h-4 w-4" />
                        Excellence in Dentistry
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight">
                        Mastery <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">
                            Programs
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                        Take your skills to the highest level with our intensive mastery programs exclusively in Fixed Orthodontics.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program) => (
                        <Link
                            key={program.path}
                            to={program.path}
                            className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#d4af37]/30 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#d4af37]/10 transition-colors"></div>

                            <div className="h-12 w-12 bg-[#0f172a] rounded-xl flex items-center justify-center text-[#d4af37] mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#0f172a]/10">
                                <Award className="h-6 w-6" />
                            </div>

                            <h3 className="text-xl font-bold text-[#0f172a] mb-3 font-serif group-hover:text-[#d4af37] transition-colors">
                                {program.title}
                            </h3>

                            <p className="text-slate-600 mb-6 leading-relaxed">
                                {program.description}
                            </p>

                            <div className="flex items-center text-[#d4af37] font-medium group-hover:translate-x-2 transition-transform">
                                Learn more <ArrowRight className="h-4 w-4 ml-2" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
