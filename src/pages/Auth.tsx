import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export const Auth: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        const endpoint = isLogin
            ? 'http://localhost:5000/api/auth/login'
            : 'http://localhost:5000/api/auth/register';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(
                    isLogin
                        ? { email, password }
                        : { name, email, password }
                ),
            });

            const data = await response.json();

            if (response.ok) {
                if (isLogin && data.token) {
                    localStorage.setItem('token', data.token);
                    setMessage('Successfully logged in!');

                    setTimeout(() => {
                        navigate('/');
                    }, 500);
                } else {
                    setMessage(
                        'Account created successfully! You can now log in.'
                    );
                    setIsLogin(true);
                    setName('');
                    setPassword('');
                }
            } else {
                setMessage(
                    data.message ||
                    data.error ||
                    'An error occurred. Please check your information.'
                );
            }
        } catch (err) {
            console.error('Auth error:', err);
            setMessage(
                'Unable to connect to the server. Please ensure the backend is running.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#171311] font-sans flex flex-col justify-between">
            <Navbar />

            <main className="flex-1 flex items-center justify-center px-4 py-16">
                <div className="max-w-md w-full bg-white border border-stone-200 p-8 sm:p-12 shadow-sm">

                    <div className="text-center mb-8">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-semibold mb-3 block">
                            {isLogin ? 'Welcome Back' : 'Join Our World'}
                        </span>

                        <h2 className="text-2xl font-serif font-normal tracking-[0.1em] text-black">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </h2>
                    </div>

                    {message && (
                        <div
                            className={`mb-6 p-3 text-xs text-center tracking-wider ${message.includes('Successfully') ||
                                message.includes('successfully')
                                ? 'bg-stone-50 text-black border border-stone-200'
                                : 'bg-red-50 text-red-600'
                                }`}
                        >
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {!isLogin && (
                            <div>
                                <label className="block text-[10px] font-semibold tracking-[0.2em] text-black mb-2 uppercase">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    placeholder="Your full name"
                                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 text-xs tracking-wider focus:outline-none focus:border-black transition-colors"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-[10px] font-semibold tracking-[0.2em] text-black mb-2 uppercase">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="name@example.com"
                                className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 text-xs tracking-wider focus:outline-none focus:border-black transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-semibold tracking-[0.2em] text-black mb-2 uppercase">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                                placeholder="••••••••"
                                className="w-full px-4 py-3 bg-[#FAF9F6] border border-stone-200 text-xs tracking-wider focus:outline-none focus:border-black transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-black text-white text-[10px] tracking-[0.25em] font-semibold uppercase hover:bg-stone-800 transition-all duration-300 disabled:opacity-50"
                        >
                            {loading
                                ? 'Processing...'
                                : isLogin
                                    ? 'Sign In'
                                    : 'Register'}
                        </button>
                    </form>

                    <div className="text-center mt-8 pt-6 border-t border-stone-100">
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setMessage('');
                            }}
                            type="button"
                            className="text-[10px] tracking-[0.15em] text-stone-500 hover:text-black uppercase transition-colors"
                        >
                            {isLogin
                                ? "Don't have an account? Create one"
                                : "Already have an account? Sign In"}
                        </button>
                    </div>

                    <div className="text-center mt-4">
                        <Link
                            to="/"
                            className="text-[9px] tracking-[0.2em] text-stone-400 hover:text-black uppercase transition-colors"
                        >
                            Return to Store
                        </Link>
                    </div>

                </div>
            </main>

            <footer className="w-full bg-[#292722] text-[#F1EEE8] overflow-hidden">
                <div className="max-w-[1280px] mx-auto px-[25px] md:px-[45px] lg:px-[70px] pt-[40px] pb-[30px]">
                    <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr_0.7fr] gap-[30px] pb-[30px]">

                        <div className="max-w-[380px]">
                            <h2 className="m-0 font-serif font-light text-[24px] tracking-[0.20em] text-[#F1EEE8]">
                                ELARA
                            </h2>

                            <p className="m-0 mt-[10px] text-[10px] leading-[1.8] font-sans text-[#B9B3AA]">
                                Hand-poured candles made to bring warmth, atmosphere, and quiet beauty into everyday moments.
                            </p>
                        </div>

                        <div>
                            <p className="m-0 mb-[12px] text-[8px] tracking-[0.28em] uppercase font-sans font-semibold text-[#D7D0C7]">
                                EXPLORE
                            </p>

                            <div className="flex flex-col gap-[8px]">
                                <Link to="/" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors">
                                    HOME
                                </Link>

                                <Link to="/shop" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors">
                                    SHOP
                                </Link>

                                <Link to="/our-fragrances" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors">
                                    OUR FRAGRANCES
                                </Link>
                            </div>
                        </div>

                        <div>
                            <p className="m-0 mb-[12px] text-[8px] tracking-[0.28em] uppercase font-sans font-semibold text-[#D7D0C7]">
                                INFORMATION
                            </p>

                            <div className="flex flex-col gap-[8px]">
                                <Link to="/faq" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors">
                                    FAQ
                                </Link>

                                <Link to="/contact" className="text-[9px] tracking-[0.10em] font-sans text-[#AFA9A1] hover:text-white transition-colors">
                                    CONTACT
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="w-full h-[1px] bg-[#4A4742] my-4" />

                    <div className="flex flex-col md:flex-row items-center justify-between gap-[10px] text-[7px] tracking-[0.12em] uppercase font-sans text-[#88827A]">
                        <p>© 2026 ELARA. ALL RIGHTS RESERVED.</p>
                        <p>MADE FOR THE MOMENTS THAT MATTER</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};