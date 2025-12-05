import { Mail, Phone, MapPin, Send, Sparkles, Clock, MessageSquare, User, AtSign, FileText } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        setTimeout(() => {
            setFormData({ name: "", email: "", subject: "", message: "" });
            setSubmitted(false);
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-[#d4af37]/30 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-[#d4af37]/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-full h-[600px] bg-blue-500/5 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

            {/* Hero Section */}
            <div className="relative pt-28 pb-12 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] mb-6 text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="h-3 w-3" />
                        We'd Love to Hear From You
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 leading-tight tracking-tight">
                        Get in <span className="text-transparent bg-clip-text bg-linear-to-r from-[#d4af37] to-[#f3e5ab]">Touch</span>
                    </h1>

                    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Have questions about our fellowship tracks or clinical lab access? Our coordinators are ready to assist you on your journey to mastery.
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                    {/* Left Side: Contact Info & Office Hours (Span 5) */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 gap-4">
                            {[
                                {
                                    icon: MapPin,
                                    title: "Visit Us",
                                    content: "Flat no-503, 5th Floor, MVS Heights, Vinayaka nagar, Khanamet, Madhapur, Hyderabad-500081",
                                    action: "View on Map"
                                },
                                {
                                    icon: Phone,
                                    title: "Call Us",
                                    content: "+91-9866937777\n+91-9032018887",
                                    action: "Call Now"
                                },
                                {
                                    icon: Mail,
                                    title: "Email Us",
                                    content: "indiandentalacademy@gmail.com",
                                    action: "Send Email"
                                }
                            ].map((item, index) => (
                                <div key={index} className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 p-5 rounded-2xl hover:border-[#d4af37]/30 transition-all duration-300 group flex items-start gap-4 hover:bg-slate-900/60">
                                    <div className="shrink-0 w-12 h-12 bg-linear-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700/50 flex items-center justify-center group-hover:scale-105 transition-transform text-[#d4af37] shadow-lg">
                                        <item.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-bold font-serif text-white mb-1 group-hover:text-[#d4af37] transition-colors">{item.title}</h3>
                                        <p className="text-slate-400 text-sm mb-2 leading-snug whitespace-pre-line">
                                            {item.content}
                                        </p>
                                        <span className="text-[#d4af37] text-xs font-bold uppercase tracking-wider group-hover:underline cursor-pointer flex items-center gap-1">
                                            {item.action} <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Office Hours Card */}
                        <div className="bg-linear-to-br from-slate-900 to-slate-950 border border-slate-800 p-6 rounded-2xl relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="p-2 bg-[#d4af37]/10 rounded-lg text-[#d4af37]">
                                        <Clock className="h-5 w-5" />
                                    </div>
                                    <h3 className="text-lg font-bold font-serif text-white">Office Hours</h3>
                                </div>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                        <span className="text-slate-400">Monday - Friday</span>
                                        <span className="font-bold text-white bg-slate-800/50 px-2 py-1 rounded">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                        <span className="text-slate-400">Saturday</span>
                                        <span className="font-bold text-white bg-slate-800/50 px-2 py-1 rounded">9:00 AM - 2:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-1">
                                        <span className="text-slate-400">Sunday</span>
                                        <span className="text-red-400 font-bold bg-red-500/10 px-2 py-1 rounded border border-red-500/20 text-xs uppercase tracking-wide">Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Contact Form (Span 7) */}
                    <div className="lg:col-span-7">
                        <div className="bg-slate-900/40 backdrop-blur-xl rounded-2xl p-1 border border-slate-800/60 shadow-2xl relative sticky top-28">
                            {/* Gradient Border Effect */}
                            <div className="absolute inset-0 bg-linear-to-br from-[#d4af37]/20 via-transparent to-transparent rounded-2xl pointer-events-none opacity-50"></div>

                            <div className="bg-slate-950/80 rounded-xl p-6 md:p-8 relative z-10 overflow-hidden">
                                <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-[80px]"></div>

                                <div className="mb-8 border-b border-slate-800 pb-6">
                                    <h2 className="text-2xl font-bold font-serif text-white mb-2 flex items-center gap-2">
                                        <MessageSquare className="h-6 w-6 text-[#d4af37]" />
                                        Send us a Message
                                    </h2>
                                    <p className="text-slate-400 text-sm">Fill out the form below and we'll get back to you shortly.</p>
                                </div>

                                {submitted ? (
                                    <div className="py-12 flex flex-col items-center justify-center text-center animate-fade-in">
                                        <div className="h-16 w-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 border border-emerald-500/20 text-emerald-500">
                                            <Send className="h-8 w-8" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                                        <p className="text-slate-400 max-w-xs">Thank you for contacting us. We will respond to your inquiry within 24 hours.</p>
                                        <button
                                            onClick={() => setSubmitted(false)}
                                            className="mt-8 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium text-sm transition-colors"
                                        >
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div className="space-y-1.5 group">
                                                <label htmlFor="name" className="text-xs font-bold text-slate-400 ml-1 uppercase tracking-wider group-focus-within:text-[#d4af37] transition-colors">Your Name</label>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500 group-focus-within:text-[#d4af37] transition-colors" />
                                                    <input
                                                        id="name"
                                                        type="text"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="w-full bg-slate-900/50 rounded-xl border border-slate-700 px-3 pl-10 py-2.5 text-sm text-white placeholder-slate-600 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all hover:border-slate-600"
                                                        placeholder="Dr. Jane Doe"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-1.5 group">
                                                <label htmlFor="email" className="text-xs font-bold text-slate-400 ml-1 uppercase tracking-wider group-focus-within:text-[#d4af37] transition-colors">Email Address</label>
                                                <div className="relative">
                                                    <AtSign className="absolute left-3 top-2.5 h-4 w-4 text-slate-500 group-focus-within:text-[#d4af37] transition-colors" />
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        className="w-full bg-slate-900/50 rounded-xl border border-slate-700 px-3 pl-10 py-2.5 text-sm text-white placeholder-slate-600 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all hover:border-slate-600"
                                                        placeholder="you@example.com"
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 group">
                                            <label htmlFor="subject" className="text-xs font-bold text-slate-400 ml-1 uppercase tracking-wider group-focus-within:text-[#d4af37] transition-colors">Subject</label>
                                            <div className="relative">
                                                <FileText className="absolute left-3 top-2.5 h-4 w-4 text-slate-500 group-focus-within:text-[#d4af37] transition-colors" />
                                                <input
                                                    id="subject"
                                                    type="text"
                                                    value={formData.subject}
                                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                                    className="w-full bg-slate-900/50 rounded-xl border border-slate-700 px-3 pl-10 py-2.5 text-sm text-white placeholder-slate-600 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all hover:border-slate-600"
                                                    placeholder="Course inquiry, support, etc..."
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 group">
                                            <label htmlFor="message" className="text-xs font-bold text-slate-400 ml-1 uppercase tracking-wider group-focus-within:text-[#d4af37] transition-colors">Message</label>
                                            <textarea
                                                id="message"
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                rows={4}
                                                className="w-full bg-slate-900/50 rounded-xl border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all resize-none hover:border-slate-600"
                                                placeholder="How can we help you?"
                                                required
                                            />
                                        </div>

                                        <button type="submit" className="w-full bg-linear-to-r from-[#d4af37] to-[#b39025] text-white py-3.5 rounded-xl font-bold shadow-lg shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 flex items-center justify-center gap-2 group mt-4 transform hover:-translate-y-0.5 transition-all duration-300">
                                            <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                            Send Message
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
