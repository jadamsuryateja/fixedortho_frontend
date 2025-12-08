import {
  Award,
  Users,
  BookOpen,
  Globe,
  Target,
  Heart,
  TrendingUp,
  Sparkles,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AboutPage() {
  const navigate = useNavigate();

  const stats = [
    { label: "Years of Excellence", value: "20+" },
    { label: "Dentists Trained", value: "10,000+" },
    { label: "Course Programs", value: "50+" },
    { label: "Countries Reached", value: "30+" },
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description:
        "Training covers all aspects of clinical orthodontics, from basic diagnosis and treatment planning to advanced techniques like mini-implants and lingual orthodontics.",
    },
    {
      icon: Users,
      title: "Extensive Hands-On Training",
      description:
        "Participants gain practical skills through exercises on typodont models and, in clinical courses, on patients under the supervision of experienced orthodontists.",
    },
    {
      icon: Heart,
      title: "5 Years of Free Mentoring",
      description:
        "A unique highlight of our program is the provision of 5 years of free post-course online mentoring (hand-holding) for all your new and in-progress cases.",
    },
    {
      icon: Globe,
      title: "Flexible Learning Options",
      description:
        "We offer flexible enrollment dates and formats, including online courses where participants can study at their own pace from anywhere in the world.",
    },
    {
      icon: Award,
      title: "Certification",
      description:
        "Upon successful completion, participants receive certification from AFO India, with an option for AFO New York certification.",
    },
  ];

  const milestones = [
    {
      year: "2004",
      title: "Foundation",
      description:
        "Fixed Orthodontics was established with a vision to transform dental education in India.",
    },
    {
      year: "2006",
      title: "First in India",
      description:
        "Launched the first Continuing Dental Education (CDE) programs in the country.",
    },
    {
      year: "2010",
      title: "International Expansion",
      description:
        "Began offering specialized training programs for international dental professionals.",
    },
    {
      year: "2015",
      title: "Online Learning",
      description:
        "Introduced comprehensive online courses with video lectures and digital resources.",
    },
    {
      year: "2020",
      title: "Global Recognition",
      description:
        "Reached milestone of training dentists from over 30 countries worldwide.",
    },
    {
      year: "2024",
      title: "Continued Growth",
      description:
        "Serving thousands of dental professionals with cutting-edge education programs.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/about.png')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/80 to-slate-900"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] mb-8 animate-fade-in-up backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold tracking-wider uppercase">Crafted for Clinical Excellence</span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight font-serif">
            About <span className="text-transparent bg-clip-text bg-[linear-gradient(to_right,#d4af37,#f3e5ab,#d4af37,#f3e5ab,#d4af37)] bg-[length:200%_auto] animate-shine">Fixed Orthodontics</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
            Indian Dental Academy is a leader in continuing dental education, dedicated to training dentists in all aspects of the field and offering a wide range of certified courses in various formats.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-24">
        {/* Stats Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors group">
              <div className="text-3xl font-bold text-[#d4af37] mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Mission & Vision */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-[#d4af37] font-bold uppercase tracking-widest text-sm">
                <Target className="h-4 w-4" />
                <span>Our Mission</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white font-serif">Our Mission and Philosophy</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Our mission is to make practical, high-quality orthodontic education accessible to general dentists.
                </p>
                <p>
                  We achieve this through the "Realistic Treatment Philosophy" developed by our Director and chief faculty, Dr. Ravi Kumar, which simplifies complex orthodontic mechanics for general practice.
                </p>
                <p>
                  Our focus is on practical education that builds immediate clinical confidence.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#d4af37] to-[#b4941f] p-1 rounded-3xl shadow-2xl shadow-[#d4af37]/20">
              <div className="bg-slate-900 rounded-[22px] p-8 space-y-6 h-full">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center text-[#d4af37]">
                  <Globe className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif">Specialized Training</h3>
                <p className="text-slate-400 leading-relaxed">
                  We specialize in providing comprehensive and practical training in fixed orthodontics, specifically tailored for general dental practitioners (GDPs) who wish to safely and confidently incorporate orthodontic procedures into their practice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white font-serif mb-4">Key Features of Our Programs</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-[#d4af37]/10 text-[#d4af37] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-serif">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12">
          <div className="flex items-start gap-6">
            <div className="hidden md:flex w-12 h-12 bg-red-500/10 rounded-xl items-center justify-center text-red-500 shrink-0">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl lg:text-3xl font-bold text-white font-serif">Important Disclaimer</h2>
              <p className="text-slate-400 leading-relaxed">
                Please note that our programs are continuing education courses and are not applicable to any formal degree program. The certificates awarded do not confer a recognized specialist qualification in orthodontics or enable the holder to practice as a certified specialist. It is the participant's responsibility to check their local regulatory authority's guidelines regarding the scope of practice after completing the course.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-[#d4af37] via-[#b4941f] to-[#8a7015] text-white text-center p-12 space-y-8 shadow-2xl shadow-[#d4af37]/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
          <div className="relative z-10">
            <Users className="h-16 w-16 mx-auto mb-6 text-white drop-shadow-md" />
            <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-4">Join Our Global Cohort</h2>
            <p className="text-white/90 max-w-2xl mx-auto text-lg mb-8 font-medium">
              Build lifelong community with thousands of dentists who trust Fixed Orthodontics for carefully mentored upskilling.
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-white text-[#8a7015] px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-lg hover:shadow-xl hover:scale-105 transform duration-300 flex items-center gap-2 mx-auto"
            >
              Explore Our Courses
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
