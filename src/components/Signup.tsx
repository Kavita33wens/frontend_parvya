
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const API_URL =import.meta.env.VITE_API_URL

function Signup() {
    const [emailid, setEmailid] = useState("");
    const [pwd, setPwd] = useState("");
    const [utype, setUtype] = useState("Citizen");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    async function doSignup(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setMessage("");
        setSuccess(false);

        if (!emailid.trim() || !pwd.trim()) {
            setMessage("Please fill all the fields.");
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                `${API_URL}/user/signup`,
                {
                    emailid: emailid.trim(),
                    pwd: pwd,
                    utype: utype
                }
            );

            setMessage(res.data.msg);

            if (res.data.status === true) {
                setSuccess(true);
                setPwd("");
            }
        }
        catch (err: any) {
            setMessage(
                err.response?.data?.msg ||
                "Registration failed. Please try again."
            );
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F4ECE7] px-4 py-8 md:px-8 flex items-center justify-center">

            {/* OUTER FRAME */}
            <div className="w-full max-w-6xl rounded-4xl overflow-hidden bg-[#FFFCF8] border border-[#E4D3CC] shadow-[0_30px_90px_rgba(75,29,42,0.16)]">

                {/* TOP BRAND BAR */}
                <div className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-[#EADDD6]">

                    <Link
                        to="/"
                        className="text-3xl font-serif font-bold text-[#4B1D2A] tracking-tight"
                    >
                        Parvya
                        <span className="text-[#9B4A59]">.</span>
                    </Link>

                    <p className="hidden sm:block text-[10px] md:text-xs tracking-[3px] uppercase text-[#9A7778]">
                        Discover · Plan · Celebrate
                    </p>

                    <Link
                        to="/login"
                        className="text-sm font-semibold text-[#7B2635] hover:text-[#4B1D2A] transition"
                    >
                        Login →
                    </Link>

                </div>

                {/* MAIN CONTENT */}
                <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] p-3 md:p-5 gap-3 md:gap-5">

                    {/* IMAGE PANEL */}
                    <div className="relative min-h-105 lg:min-h-162.5 rounded-3xl overflow-hidden bg-[#4B1D2A]">

                        <img
                            src="https://cdn.shopify.com/s/files/1/1019/3695/5724/files/building-texture-through-layers.jpg?v=1776760438"
                            alt="Elegant burgundy wedding table with candles and flowers"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* BURGUNDY IMAGE OVERLAY */}
                        <div className="absolute inset-0 rounded-3xl bg-linear-to-t from-[#32131F]/95 via-[#4B1D2A]/35 to-[#4B1D2A]/20"></div>

                        {/* IMAGE TEXT */}
                        <div className="relative z-10 min-h-105 lg:min-h-162.5 flex flex-col justify-between p-7 md:p-10">

                            <div>
                                <span className="inline-block rounded-full border border-white/40 text-white/90 text-[10px] tracking-[3px] uppercase px-4 py-2">
                                    The Art of Celebrating
                                </span>
                            </div>

                            <div className="max-w-md">

                                <div className="w-12 h-0.5 bg-[#D8B7B0] mb-6"></div>

                                <p className="text-[#E8C8C2] text-xs tracking-[3px] uppercase mb-4">
                                    Your Story, Your Celebration
                                </p>

                                <h1 className="text-4xl md:text-5xl font-serif font-medium text-white leading-[1.15]">
                                    Moments that
                                    <br />
                                    deserve to be
                                    <br />
                                    <span className="italic text-[#E8C8C2]">
                                        remembered.
                                    </span>
                                </h1>

                                <p className="text-white/75 text-sm md:text-base leading-7 mt-6 max-w-sm">
                                    From intimate gatherings to grand occasions,
                                    find the right people to make every detail
                                    feel special.
                                </p>

                                <div className="flex items-center gap-4 mt-8">

                                    <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white text-xl">
                                        ♡
                                    </div>

                                    <div>
                                        <p className="text-white text-sm font-medium">
                                            Plan with confidence
                                        </p>

                                        <p className="text-white/60 text-xs mt-1">
                                            Discover trusted event professionals
                                        </p>
                                    </div>

                                </div>

                            </div>

                            <p className="text-white/55 text-[10px] tracking-[2px] uppercase">
                                Parvya · Make it meaningful
                            </p>

                        </div>

                    </div>

                    {/* SIGNUP FORM PANEL */}
                    <div className="bg-[#FFFCF8] rounded-3xl flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

                        <div className="w-full max-w-md">

                            {/* FORM HEADING */}
                            <div className="mb-8">

                                <p className="text-[#A06B73] text-xs font-semibold tracking-[3px] uppercase">
                                    Become a part of Parvya
                                </p>

                                <h2 className="text-4xl md:text-[42px] font-serif text-[#4B1D2A] mt-3 leading-tight">
                                    Create your
                                    <br />
                                    account
                                    <span className="text-[#9B4A59]">.</span>
                                </h2>

                                <p className="text-[#8B7775] text-sm leading-6 mt-4">
                                    A beautiful celebration begins with
                                    the right people.
                                </p>

                            </div>

                            {/* FORM */}
                            <form onSubmit={doSignup} className="space-y-5">

                                {/* EMAIL */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wide text-[#4B1D2A] mb-2">
                                        EMAIL ADDRESS
                                    </label>

                                    <input
                                        type="email"
                                        required
                                        value={emailid}
                                        onChange={(e) => setEmailid(e.target.value)}
                                        placeholder="you@example.com"
                                        className="w-full rounded-xl px-4 py-4 bg-[#FBF5F1] border border-[#E8D8D2] text-sm text-[#4B1D2A] placeholder:text-[#B5A09B] outline-none focus:border-[#7B2635] focus:bg-white transition"
                                    />
                                </div>

                                {/* PASSWORD */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wide text-[#4B1D2A] mb-2">
                                        PASSWORD
                                    </label>

                                    <div className="flex items-center rounded-xl overflow-hidden bg-[#FBF5F1] border border-[#E8D8D2] focus-within:border-[#7B2635] focus-within:bg-white transition">

                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            value={pwd}
                                            onChange={(e) => setPwd(e.target.value)}
                                            placeholder="Create a password"
                                            className="w-full px-4 py-4 bg-transparent text-sm text-[#4B1D2A] placeholder:text-[#B5A09B] outline-none"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="px-4 text-xs font-bold text-[#7B2635] hover:text-[#4B1D2A]"
                                        >
                                            {showPassword ? "HIDE" : "SHOW"}
                                        </button>

                                    </div>
                                </div>

                                {/* ACCOUNT TYPE */}
                                <div>
                                    <label className="block text-xs font-bold tracking-wide text-[#4B1D2A] mb-3">
                                        JOIN PARVYA AS
                                    </label>

                                    <div className="grid grid-cols-2 gap-3">

                                        {/* CITIZEN */}
                                        <button
                                            type="button"
                                            onClick={() => setUtype("Citizen")}
                                            className={`relative text-left p-4 rounded-2xl border transition ${utype === "Citizen"
                                                    ? "border-[#7B2635] bg-[#F5E8E6]"
                                                    : "border-[#E8D8D2] bg-white hover:border-[#C9A5A7]"
                                                }`}
                                        >
                                            <span className="text-2xl text-[#7B2635]">
                                                ♡
                                            </span>

                                            <p className="text-sm font-bold text-[#4B1D2A] mt-3">
                                                Citizen
                                            </p>

                                            <p className="text-[11px] text-[#9A7778] mt-1 leading-4">
                                                Find services for your event
                                            </p>

                                            {utype === "Citizen" && (
                                                <span className="absolute top-3 right-3 text-[#7B2635] text-sm">
                                                    ✓
                                                </span>
                                            )}
                                        </button>

                                        {/* VENDOR */}
                                        <button
                                            type="button"
                                            onClick={() => setUtype("Vendor")}
                                            className={`relative text-left p-4 rounded-2xl border transition ${utype === "Vendor"
                                                    ? "border-[#7B2635] bg-[#F5E8E6]"
                                                    : "border-[#E8D8D2] bg-white hover:border-[#C9A5A7]"
                                                }`}
                                        >
                                            <span className="text-2xl text-[#7B2635]">
                                                ✧
                                            </span>

                                            <p className="text-sm font-bold text-[#4B1D2A] mt-3">
                                                Vendor
                                            </p>

                                            <p className="text-[11px] text-[#9A7778] mt-1 leading-4">
                                                Showcase your business
                                            </p>

                                            {utype === "Vendor" && (
                                                <span className="absolute top-3 right-3 text-[#7B2635] text-sm">
                                                    ✓
                                                </span>
                                            )}
                                        </button>

                                    </div>
                                </div>

                                {/* MESSAGE */}
                                {message && (
                                    <div
                                        className={`rounded-xl p-3 text-sm border ${success
                                                ? "bg-green-50 text-green-700 border-green-200"
                                                : "bg-red-50 text-red-700 border-red-200"
                                            }`}
                                    >
                                        {success ? "✓ " : "! "}
                                        {message}
                                    </div>
                                )}

                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded-full py-4 bg-[#7B2635] text-white text-sm font-bold tracking-wide hover:bg-[#4B1D2A] transition duration-300 disabled:opacity-60"
                                >
                                    {loading
                                        ? "Creating Account..."
                                        : "Create Account →"}
                                </button>

                            </form>

                            {/* LOGIN */}
                            <p className="text-center text-sm text-[#8B7775] mt-7">
                                Already have an account?

                                <Link
                                    to="/login"
                                    className="font-bold text-[#7B2635] ml-2 hover:underline"
                                >
                                    Login
                                </Link>
                            </p>

                            {/* FOOTER */}
                            <div className="mt-8 pt-5 border-t border-[#EADDD6] flex items-center justify-between">

                                <p className="text-[10px] text-[#B09A95] tracking-wide">
                                    © 2026 PARVYA
                                </p>

                                <p className="text-[10px] text-[#B09A95] tracking-wide">
                                    MADE FOR YOUR MOMENTS
                                </p>

                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Signup;
