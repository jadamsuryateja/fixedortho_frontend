import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Loader2, ShieldCheck, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function AdminLoginPage() {
    const [formData, setFormData] = useState({
        name: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: formData.name, password: formData.password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.msg || 'Login failed');
            }

            localStorage.setItem('adminToken', data.token);
            navigate('/admin');

        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <canvas
                    id="ortho-canvas"
                    className="absolute top-0 left-0 w-full h-full opacity-20"
                    ref={(canvas) => {
                        if (canvas) {
                            const ctx = canvas.getContext('2d');
                            canvas.width = window.innerWidth;
                            canvas.height = window.innerHeight;

                            const particles = [];
                            const particleCount = 50;

                            for (let i = 0; i < particleCount; i++) {
                                particles.push({
                                    x: Math.random() * canvas.width,
                                    y: Math.random() * canvas.height,
                                    size: Math.random() * 20 + 10,
                                    speedX: Math.random() * 0.5 - 0.25,
                                    speedY: Math.random() * 0.5 - 0.25,
                                    type: Math.floor(Math.random() * 3), // 0: tooth, 1: brace, 2: wire
                                    opacity: Math.random() * 0.5 + 0.2
                                });
                            }

                            function drawTooth(ctx, x, y, size) {
                                ctx.beginPath();
                                ctx.moveTo(x, y);
                                ctx.quadraticCurveTo(x + size / 2, y - size / 2, x + size, y);
                                ctx.quadraticCurveTo(x + size, y + size, x + size / 2, y + size * 1.2);
                                ctx.quadraticCurveTo(x, y + size, x, y);
                                ctx.strokeStyle = '#d4af37';
                                ctx.lineWidth = 1;
                                ctx.stroke();
                            }

                            function drawBrace(ctx, x, y, size) {
                                ctx.strokeRect(x, y, size, size * 0.8);
                                ctx.moveTo(x, y + size * 0.4);
                                ctx.lineTo(x + size, y + size * 0.4);
                                ctx.stroke();
                            }

                            function drawWire(ctx, x, y, size) {
                                ctx.beginPath();
                                ctx.arc(x, y, size, 0, Math.PI * 2);
                                ctx.strokeStyle = '#d4af37';
                                ctx.stroke();
                            }

                            function animate() {
                                ctx.clearRect(0, 0, canvas.width, canvas.height);
                                particles.forEach(p => {
                                    p.x += p.speedX;
                                    p.y += p.speedY;

                                    if (p.x < 0) p.x = canvas.width;
                                    if (p.x > canvas.width) p.x = 0;
                                    if (p.y < 0) p.y = canvas.height;
                                    if (p.y > canvas.height) p.y = 0;

                                    ctx.save();
                                    ctx.translate(p.x, p.y);
                                    ctx.rotate(p.x * 0.01);
                                    ctx.globalAlpha = p.opacity;

                                    if (p.type === 0) drawTooth(ctx, 0, 0, p.size);
                                    else if (p.type === 1) drawBrace(ctx, 0, 0, p.size);
                                    else drawWire(ctx, 0, 0, p.size);

                                    ctx.restore();
                                });
                                requestAnimationFrame(animate);
                            }
                            animate();
                        }
                    }}
                ></canvas>
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#d4af37]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-sm overflow-hidden border border-slate-800 relative z-10 transition-all duration-300">
                <div className="p-6 border-b border-slate-800 text-center relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#d4af37] to-transparent opacity-50"></div>

                    <div className="mx-auto h-12 w-12 bg-linear-to-br from-[#d4af37] to-[#f3e5ab] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-[#d4af37]/20 transform rotate-3">
                        <ShieldCheck className="h-6 w-6 text-slate-900" />
                    </div>
                    <h2 className="text-2xl font-bold text-white font-serif tracking-tight">Admin Portal</h2>
                    <p className="text-slate-400 text-xs mt-1">Enter your credentials</p>
                </div>

                <div className="p-6 pt-6">
                    {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg text-center flex items-center justify-center gap-2">
                            <ShieldCheck className="h-3 w-3" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider ml-1">Username</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-4 w-4 text-slate-500 group-focus-within:text-[#d4af37] transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="block w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:ring-1 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all outline-none"
                                    placeholder="Enter username"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-wider ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-slate-500 group-focus-within:text-[#d4af37] transition-colors" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="block w-full pl-9 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:ring-1 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all outline-none"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-[#d4af37] transition-colors focus:outline-none"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-linear-to-r from-[#d4af37] to-[#f3e5ab] text-slate-900 font-bold py-3 rounded-lg shadow-lg shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-6 text-sm"
                        >
                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                                <>
                                    <span>Login</span>
                                    <ArrowRight className="h-4 w-4" />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="p-3 bg-slate-950/50 border-t border-slate-800 text-center">
                    <p className="text-[10px] text-slate-500">
                        Restricted access. Authorized personnel only.
                    </p>
                </div>
            </div>
        </div >
    );
}
