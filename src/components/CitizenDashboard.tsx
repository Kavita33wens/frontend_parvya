
import  { useState } from "react";
import { useNavigate } from "react-router-dom";

import CitizenRegister from "./CitizenRegister";
import FindVendors from "./FindVendors";
import Favs from "./Favs";

function CitizenDashboard() {
    const navigate = useNavigate();

    const [activePage, setActivePage] = useState("Overview");

    const email =
        localStorage.getItem("UserEmail") ||
        localStorage.getItem("eventMapEmail") ||
        "Citizen";

    function doLogout() {
        localStorage.removeItem("UserEmail");
        localStorage.removeItem("UserType");
        localStorage.removeItem("Token");

        // Remove older EventMap auth keys too
        localStorage.removeItem("eventMapEmail");
        localStorage.removeItem("eventMapUserType");
        localStorage.removeItem("eventMapToken");

        navigate("/login");
    }

    const menuItems = [
        { name: "Overview", icon: "⌂" },
        { name: "My Profile", icon: "♙" },
        { name: "Search Vendors", icon: "⌕" },
        { name: "My Favourites", icon: "♡" }
    ];

    return (
        <div className="min-h-screen bg-[#FAF7F2] flex flex-col md:flex-row text-[#3D2630]">

            {/* SIDEBAR */}
            <aside className="w-full md:w-67.5 bg-[#4B1D2A] text-white flex flex-col md:min-h-screen shrink-0">

                {/* BRAND */}
                <div className="px-7 py-7 border-b border-white/10">
                    <h1 className="text-3xl font-serif font-bold tracking-wide">
                        Parvya<span className="text-[#D8B7B0]">.</span>
                    </h1>

                    <p className="text-[10px] uppercase tracking-[3px] text-white/50 mt-2">
                        Celebrate beautifully
                    </p>
                </div>

                {/* USER PROFILE */}
                <div className="px-6 py-7 border-b border-white/10">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-[#D8B7B0] text-[#4B1D2A] flex items-center justify-center text-2xl font-serif font-bold">
                            C
                        </div>

                        <div className="min-w-0">
                            <h2 className="font-semibold text-white">
                                Citizen Account
                            </h2>

                            <p className="text-xs text-white/55 mt-1 break-all">
                                {email}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 text-xs text-[#E8D8C8]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D8B7B0]" />
                        Event Explorer
                    </div>
                </div>

                {/* NAVIGATION */}
                <nav className="flex-1 px-4 py-6">
                    <p className="px-4 mb-4 text-[10px] uppercase tracking-[2px] text-white/40">
                        Workspace
                    </p>

                    <div className="space-y-2">
                        {menuItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => setActivePage(item.name)}
                                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-200 ${activePage === item.name
                                        ? "bg-[#FAF7F2] text-[#4B1D2A] shadow-md font-semibold"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <span className="w-7 text-center text-xl">
                                    {item.icon}
                                </span>

                                <span className="text-sm">
                                    {item.name}
                                </span>

                                {activePage === item.name && (
                                    <span className="ml-auto text-[#9B4A59]">
                                        ›
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </nav>


                {/* SIDEBAR FOOTER */}
                <div className="p-5 border-t border-white/10">

                    {/* CELEBRATION MESSAGE */}
                    <div className="rounded-2xl bg-white/60 border border-white/10 p-4 mb-5">
                        <p className="text-sm font-serif font-semibold text-[#E8D8C8]">
                            Your next celebration
                        </p>

                        <p className="text-xs text-white/50 mt-2 leading-relaxed">
                            Discover beautiful ideas and trusted event vendors.
                        </p>
                    </div>

                    {/* SIGN OUT BUTTON */}
                    <button
                        type="button"
                        onClick={doLogout}
                        className="group w-full flex items-center justify-between gap-3 rounded-full border border-[#D8B7B0]/40 bg-[#FAF7F2] px-5 py-3.5 text-sm font-semibold text-[#4B1D2A] shadow-sm transition-all duration-300 hover:bg-[#D8B7B0] hover:border-[#D8B7B0] hover:shadow-lg"
                    >
                        <span className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1E4E0] text-[#7B2635] transition group-hover:bg-[#4B1D2A] group-hover:text-white">
                                ↪
                            </span>

                            Sign Out
                        </span>

                        <span className="text-lg text-[#9B4A59] transition-transform group-hover:translate-x-1">
                            →
                        </span>
                    </button>

                    <p className="mt-4 text-center text-[10px] tracking-wide text-white/30">
                        PARVYA · CELEBRATE BEAUTIFULLY
                    </p>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 min-w-0">

                {/* TOP HEADER */}
                <header className="bg-[#FFFCF8] border-b border-[#E8D8C8]/70 px-5 md:px-10 py-5 flex justify-between items-center">
                    <div>
                        <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                            Parvya / Workspace
                        </p>

                        <h2 className="text-2xl font-serif font-bold text-[#4B1D2A] mt-1">
                            {activePage}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-[#4B1D2A]">
                                Welcome back
                            </p>

                            <p className="text-xs text-[#9A8588] mt-1">
                                Your celebration journey
                            </p>
                        </div>

                        <div className="w-11 h-11 rounded-full bg-[#E8D8C8] border border-[#D8B7B0] text-[#4B1D2A] flex items-center justify-center font-serif font-bold">
                            C
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <div className="p-5 md:p-10 max-w-375 mx-auto">

                    {/* OVERVIEW */}
                    {activePage === "Overview" && (
                        <div>

                            {/* WELCOME BANNER */}
                            <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-[#7B2635] via-[#632332] to-[#4B1D2A] p-7 md:p-12 text-white shadow-lg">

                                <div className="relative z-10 max-w-2xl">
                                    <p className="text-xs uppercase tracking-[3px] text-[#E8CFCB]">
                                        Welcome to Parvya
                                    </p>

                                    <h1 className="text-3xl md:text-5xl font-serif font-bold leading-tight mt-5">
                                        Every Celebration
                                        <br />
                                        Begins With a Dream.
                                    </h1>

                                    <p className="mt-5 max-w-lg text-sm md:text-base leading-relaxed text-white/75">
                                        Discover trusted vendors, explore beautiful
                                        services and bring your special occasions
                                        to life with Parvya.
                                    </p>

                                    <button
                                        onClick={() => setActivePage("Search Vendors")}
                                        className="mt-8 inline-flex items-center gap-3 bg-[#FAF7F2] text-[#4B1D2A] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-white hover:shadow-lg transition-all"
                                    >
                                        Explore Vendors
                                        <span className="text-lg">→</span>
                                    </button>
                                </div>

                                {/* DECORATIVE CIRCLES */}
                                <div className="absolute -right-24 -bottom-32 w-80 h-80 rounded-full border-40 border-white/6" />

                                <div className="absolute right-16 top-10 w-36 h-36 rounded-full border border-white/10" />

                                <div className="absolute right-28 bottom-12 w-3 h-3 rounded-full bg-[#D8B7B0]/60" />
                            </div>

                            {/* SECTION TITLE */}
                            <div className="mt-10 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                                <div>
                                    <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                        Your personal space
                                    </p>

                                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                        Your Event Workspace
                                    </h2>
                                </div>

                                <p className="text-sm text-[#9A8588]">
                                    Everything in one place
                                </p>
                            </div>

                            {/* WORKSPACE CARDS */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                                {/* PROFILE */}
                                <button
                                    onClick={() => setActivePage("My Profile")}
                                    className="group bg-[#FFFCF8] border border-[#E8D8C8] p-6 md:p-7 rounded-3xl text-left hover:border-[#B87983] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-[#F1E4E0] text-[#7B2635] flex items-center justify-center text-2xl">
                                        ♙
                                    </div>

                                    <h3 className="text-lg font-serif font-bold text-[#4B1D2A] mt-5">
                                        My Profile
                                    </h3>

                                    <p className="text-sm text-[#9A8588] leading-relaxed mt-2">
                                        Manage your personal information and
                                        registration details.
                                    </p>

                                    <div className="mt-6 flex items-center justify-between text-sm font-semibold text-[#7B2635]">
                                        View Profile
                                        <span className="text-xl group-hover:translate-x-1 transition-transform">
                                            →
                                        </span>
                                    </div>
                                </button>

                                {/* SEARCH VENDORS */}
                                <button
                                    onClick={() => setActivePage("Search Vendors")}
                                    className="group bg-[#FFFCF8] border border-[#E8D8C8] p-6 md:p-7 rounded-3xl text-left hover:border-[#B87983] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-[#F1E4E0] text-[#7B2635] flex items-center justify-center text-2xl">
                                        ⌕
                                    </div>

                                    <h3 className="text-lg font-serif font-bold text-[#4B1D2A] mt-5">
                                        Discover Vendors
                                    </h3>

                                    <p className="text-sm text-[#9A8588] leading-relaxed mt-2">
                                        Find talented vendors and services
                                        for your special occasion.
                                    </p>

                                    <div className="mt-6 flex items-center justify-between text-sm font-semibold text-[#7B2635]">
                                        Start Exploring
                                        <span className="text-xl group-hover:translate-x-1 transition-transform">
                                            →
                                        </span>
                                    </div>
                                </button>

                                {/* FAVOURITES */}
                                <button
                                    onClick={() => setActivePage("My Favourites")}
                                    className="group bg-[#FFFCF8] border border-[#E8D8C8] p-6 md:p-7 rounded-3xl text-left hover:border-[#B87983] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-[#F1E4E0] text-[#7B2635] flex items-center justify-center text-2xl">
                                        ♡
                                    </div>

                                    <h3 className="text-lg font-serif font-bold text-[#4B1D2A] mt-5">
                                        My Favourites
                                    </h3>

                                    <p className="text-sm text-[#9A8588] leading-relaxed mt-2">
                                        Keep your favourite vendors saved
                                        for your event planning.
                                    </p>

                                    <div className="mt-6 flex items-center justify-between text-sm font-semibold text-[#7B2635]">
                                        View Saved Vendors
                                        <span className="text-xl group-hover:translate-x-1 transition-transform">
                                            →
                                        </span>
                                    </div>
                                </button>
                            </div>

                            {/* BOTTOM MESSAGE */}
                            <div className="mt-8 rounded-3xl bg-[#F1E4E0] border border-[#E5D0CC] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
                                <div className="w-12 h-12 shrink-0 rounded-full bg-[#7B2635] text-[#FAF7F2] flex items-center justify-center text-xl">
                                    ✦
                                </div>

                                <div>
                                    <h3 className="font-serif font-bold text-lg text-[#4B1D2A]">
                                        Your Celebration Starts Here
                                    </h3>

                                    <p className="text-sm text-[#805D65] leading-relaxed mt-2">
                                        Explore talented vendors and discover
                                        services that perfectly match your
                                        event requirements.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* MY PROFILE */}
                    {activePage === "My Profile" && (
                        <div className="bg-[#FFFCF8] border border-[#E8D8C8] rounded-3xl p-5 md:p-9 shadow-sm">
                            <div className="mb-7">
                                <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                    Personal details
                                </p>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                    My Profile
                                </h2>

                                <p className="text-sm text-[#9A8588] mt-2">
                                    View or update your citizen registration details.
                                </p>
                            </div>

                            <CitizenRegister />
                        </div>
                    )}

                    {/* SEARCH VENDORS */}
                    {activePage === "Search Vendors" && (
                        <div className="bg-[#FFFCF8] border border-[#E8D8C8] rounded-[28px] p-5 md:p-9 shadow-sm">
                            <div className="mb-7">
                                <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                    Find your perfect match
                                </p>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                    Discover Vendors
                                </h2>

                                <p className="text-sm text-[#9A8588] mt-2">
                                    Find the perfect vendors for your special occasions.
                                </p>
                            </div>

                            <FindVendors />
                        </div>
                    )}

                    {/* FAVOURITES */}
                    {activePage === "My Favourites" && (
                        <div className="bg-[#FFFCF8] border border-[#E8D8C8] rounded-[28px] p-5 md:p-9 shadow-sm">
                            <div className="mb-7">
                                <p className="text-xs uppercase tracking-[2px] text-[#9B4A59]">
                                    Your saved collection
                                </p>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#4B1D2A] mt-2">
                                    My Favourites
                                </h2>

                                <p className="text-sm text-[#9A8588] mt-2">
                                    Your favourite vendors, all in one place.
                                </p>
                            </div>

                            <Favs />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default CitizenDashboard;
