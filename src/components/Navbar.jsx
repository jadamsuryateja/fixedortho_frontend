import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const dropdownRef = useRef(null);
  const userDropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/user`, {
            headers: {
              'x-auth-token': token
            }
          });
          if (response.ok) {
            const data = await response.json();
            setUser(data);
          } else {
            localStorage.removeItem('token');
            setUser(null);
          }
        } catch (error) {
          console.error("Error fetching user:", error);
          localStorage.removeItem('token');
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    fetchUser();

    const handleAuthChange = () => {
      fetchUser();
    };

    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
    navigate('/signin');
    setOpen(false);
  };

  const navItems = [
    { name: 'Home', path: '/' },
  ];

  const secondaryNavItems = [
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const courseItems = [
    { to: "/courses/fellowship/fixed-orthodontics", name: "Fellowship in Fixed Orthodontics" },
    { to: "/courses/mastery/fixed-orthodontics", name: "Mastership in Fixed Orthodontics" },
  ];

  const onlineItems = [
    { to: "/courses/online/fixed-orthodontics", name: "Online Fixed Orthodontics Course" },
    { to: "/courses/online/student-orthodontics", name: "Student Orthodontics" },
  ];

  const handleMouseEnter = (name) => setActiveDropdown(name);
  const handleMouseLeave = () => setActiveDropdown(null);

  // Dynamic classes based on scroll state
  const navClasses = isScrolled
    ? "bg-white/95 backdrop-blur-lg shadow-sm border-b border-[#d4af37]/20"
    : "bg-transparent border-transparent";

  const textClasses = isScrolled
    ? "text-slate-900 hover:text-[#0f172a]"
    : "text-white uppercase tracking-widest hover:text-[#d4af37] shadow-sm";

  // Mobile menu dynamic classes
  const mobileMenuClasses = isScrolled
    ? "bg-white border-t border-slate-100"
    : "bg-black/90 backdrop-blur-xl border-t border-white/10";

  const mobileTextClasses = isScrolled
    ? "text-slate-900 hover:text-[#0f172a]"
    : "text-white/90 hover:text-[#d4af37]";

  const mobileBorderClasses = isScrolled
    ? "border-slate-200"
    : "border-white/10";

  const mobileHeadingClasses = isScrolled
    ? "text-slate-500"
    : "text-white/50";

  const mobileButtonClasses = isScrolled
    ? "text-slate-900 hover:bg-slate-50"
    : "text-white hover:bg-white/10";

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${navClasses}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <button
            type="button"
            className="flex items-center gap-3 text-left group"
            onClick={() => navigate("/")}
          >
            <div className="h-12 w-12 flex items-center justify-center group-hover:scale-105 transition-all duration-300">
              <img src="/Logo.png" alt="Logo" className="h-10 w-10 object-contain rounded-xl" />
            </div>
            <div>
              <p className="text-lg font-bold uppercase tracking-widest text-transparent bg-clip-text bg-[linear-gradient(to_right,#d4af37,#f3e5ab,#d4af37,#f3e5ab,#d4af37)] bg-size-[200%_auto] animate-shine">
                Fixed Orthodontics
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors relative group ${isScrolled ? 'text-slate-700 hover:text-[#d4af37]' : 'text-slate-300 hover:text-[#d4af37]'}`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full"></span>
              </Link>
            ))}

            {/* Courses Dropdown */}
            <div
              className="relative group"
              ref={dropdownRef}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className={`flex items-center space-x-1 text-sm font-medium transition-colors group-hover:text-[#d4af37] py-2 ${isScrolled ? 'text-slate-700' : 'text-slate-300'}`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <span>Courses</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full right-0 w-64 pt-2 transition-all duration-200 ${isDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
              >
                <div className="bg-[#0f172a] border border-slate-800 rounded-xl shadow-xl overflow-hidden backdrop-blur-xl bg-opacity-95">
                  <div className="p-2">
                    <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Fellowships
                    </div>
                    {courseItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.to}
                        className="block px-3 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-[#d4af37] rounded-lg transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                    <div className="my-2 border-t border-slate-800"></div>
                    <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Online Courses
                    </div>
                    {onlineItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.to}
                        className="block px-3 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-[#d4af37] rounded-lg transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {secondaryNavItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors relative group ${isScrolled ? 'text-slate-700 hover:text-[#d4af37]' : 'text-slate-300 hover:text-[#d4af37]'}`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full"></span>
              </Link>
            ))}

            {user ? (
              <div
                className="relative group"
                ref={userDropdownRef}
                onMouseEnter={() => setIsUserDropdownOpen(true)}
                onMouseLeave={() => setIsUserDropdownOpen(false)}
              >
                <button
                  className={`flex items-center gap-2 text-sm font-medium transition-colors py-2 ${isScrolled ? 'text-slate-700 hover:text-[#d4af37]' : 'text-slate-300 hover:text-[#d4af37]'}`}
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                >
                  <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
                    {user.profileImage ? (
                      <img src={user.profileImage} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-4 w-4 text-slate-400" />
                    )}
                  </div>
                  <span className="max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isUserDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <div
                  className={`absolute top-full right-0 w-56 pt-2 transition-all duration-200 ${isUserDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                >
                  <div className="bg-[#0f172a] border border-slate-800 rounded-xl shadow-xl overflow-hidden backdrop-blur-xl bg-opacity-95">
                    <div className="p-2">
                      <div className="px-3 py-2 border-b border-slate-800 mb-2">
                        <p className="text-sm font-medium text-white truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-[#d4af37] rounded-lg transition-colors"
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-[#d4af37] rounded-lg transition-colors"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors mt-1"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                to="/signin"
                className="px-5 py-2.5 rounded-full bg-slate-800 text-white text-sm font-medium border border-slate-700 hover:border-[#d4af37]/50 hover:text-[#d4af37] transition-all duration-300"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className={`p-2 rounded-lg transition-colors ${mobileButtonClasses}`}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className={`md:hidden absolute w-full left-0 shadow-xl max-h-[80vh] overflow-y-auto ${mobileMenuClasses}`}>
          <div className="px-4 py-6 space-y-4">

            {user && (
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-100/10 rounded-xl mb-4">
                <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
                  {user.profileImage ? (
                    <img src={user.profileImage} alt={user.name} className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-medium ${isScrolled ? 'text-slate-900' : 'text-white'}`}>{user.name}</p>
                  <p className="text-xs text-slate-500 truncate max-w-[200px]">{user.email}</p>
                </div>
              </div>
            )}

            {/* Mobile Courses */}
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className={`block text-sm font-medium ${mobileTextClasses}`}
            >
              Home
            </Link>

            <div>
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-2 ${mobileHeadingClasses}`}>Courses</h3>
              <div className={`space-y-2 pl-2 border-l-2 ${mobileBorderClasses}`}>
                {courseItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium ${mobileTextClasses}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Online Courses */}
            <div>
              <h3 className={`text-xs font-bold uppercase tracking-widest mb-2 ${mobileHeadingClasses}`}>Online Courses</h3>
              <div className={`space-y-2 pl-2 border-l-2 ${mobileBorderClasses}`}>
                {onlineItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium ${mobileTextClasses}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className={`block text-base font-medium ${mobileTextClasses}`}
            >
              About
            </Link>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className={`block text-base font-medium ${mobileTextClasses}`}
            >
              Contact
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 text-base font-medium ${mobileTextClasses}`}
                >
                  <User className="h-4 w-4" />
                  Profile
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 text-base font-medium ${mobileTextClasses}`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className={`w-full text-left flex items-center gap-2 text-base font-medium text-red-500 hover:text-red-400`}
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/signin"
                onClick={() => setOpen(false)}
                className={`block text-base font-medium ${mobileTextClasses}`}
              >
                Sign In
              </Link>
            )}

          </div>
        </div>
      )}
    </nav>
  );
}
