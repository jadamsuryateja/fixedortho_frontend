import { Mail, Phone, MapPin, Send, Sparkles, Clock } from "lucide-react";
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
        <div className="min-h-screen bg-[#0f172a] text-white">
            {/* Hero Section - Reduced padding */}
            <div className="relative pt-24 pb-8 overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1516387938699-a93567ec168e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-linear-to-b from-[#0f172a] via-[#0f172a]/90 to-[#0f172a]"></div>

                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] mb-4 text-xs font-medium">
                        <Sparkles className="h-3 w-3" />
                        We'd Love to Hear From You
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold font-serif mb-4 leading-tight">
                        Get in <span className="text-[#d4af37]">Touch</span>
                    </h1>

                    <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
                        Have questions about our fellowship tracks or clinical lab access? Our coordinators are ready to assist you.
                    </p>
                </div>
            </div>

            {/* Main Content - Reduced max-width and padding */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

                    {/* Left Side: Contact Info Cards */}
                    <div className="space-y-4">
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
                            <div key={index} className="bg-[#1e293b]/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl hover:border-[#d4af37]/50 transition-all duration-300 group flex items-start gap-5">
                                <div className="shrink-0 w-10 h-10 bg-[#0f172a] rounded-lg border border-[#d4af37]/20 flex items-center justify-center group-hover:scale-110 transition-transform text-[#d4af37]">
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold font-serif mb-1">{item.title}</h3>
                                    <p className="text-slate-400 text-sm mb-2 leading-relaxed whitespace-pre-line">
                                        {item.content}
                                    </p>
                                    <span className="text-[#d4af37] text-xs font-medium group-hover:underline cursor-pointer">
                                        {item.action}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {/* Office Hours Card */}
                        <div className="bg-linear-to-br from-[#1e293b] to-[#0f172a] border border-slate-700/50 p-6 rounded-xl relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="h-5 w-5 text-[#d4af37]" />
                                    <h3 className="text-lg font-bold font-serif">Office Hours</h3>
                                </div>
                                <div className="space-y-2 text-slate-300 text-sm">
                                    <div className="flex justify-between border-b border-white/5 pb-1">
                                        <span>Monday - Friday</span>
                                        <span className="font-medium text-white">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-1">
                                        <span>Saturday</span>
                                        <span className="font-medium text-white">9:00 AM - 2:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="text-[#d4af37]">Closed</span>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                        </div>
                    </div>

                    {/* Right Side: Contact Form - Reduced padding */}
                    <div className="bg-[#1e293b] rounded-2xl shadow-xl border border-slate-700 overflow-hidden relative sticky top-24">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37]"></div>
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#d4af37]/5 rounded-full blur-2xl"></div>

                        <div className="p-6 md:p-8 relative z-10">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold font-serif mb-2">Send us a Message</h2>
                                <p className="text-slate-400 text-sm">Fill out the form below and we'll get back to you shortly.</p>
                            </div>

                            {submitted && (
                                <div className="mb-6 p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3 text-green-400 justify-center">
                                    <div className="h-5 w-5 bg-green-500/20 rounded-full flex items-center justify-center shrink-0">
                                        <Send className="h-3 w-3" />
                                    </div>
                                    <p className="font-medium text-sm">Message sent successfully!</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1.5">
                                    <label htmlFor="name" className="text-xs font-medium text-slate-300 ml-1">Your Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-[#0f172a] rounded-lg border border-slate-700 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all"
                                        placeholder="Dr. Jane Doe"
                                        required
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="email" className="text-xs font-medium text-slate-300 ml-1">Email Address</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-[#0f172a] rounded-lg border border-slate-700 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="subject" className="text-xs font-medium text-slate-300 ml-1">Subject</label>
                                    <input
                                        id="subject"
                                        type="text"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full bg-[#0f172a] rounded-lg border border-slate-700 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all"
                                        placeholder="Course inquiry..."
                                        required
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="message" className="text-xs font-medium text-slate-300 ml-1">Message</label>
                                    <textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={4}
                                        className="w-full bg-[#0f172a] rounded-lg border border-slate-700 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] outline-hidden transition-all resize-none"
                                        placeholder="How can we help you?"
                                        required
                                    />
                                </div>

                                <button type="submit" className="w-full btn-gold py-3 text-base shadow-lg hover:shadow-[#d4af37]/20 flex items-center justify-center gap-2 group mt-2 rounded-lg">
                                    <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
